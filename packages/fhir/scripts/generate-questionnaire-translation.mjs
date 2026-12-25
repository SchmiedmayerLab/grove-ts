//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Writes the Grove FHIR catalog of translatable Questionnaire texts, and the cases it shares
 * with other implementations.
 *
 *   node scripts/generate-questionnaire-translation.mjs           rewrite both
 *   node scripts/generate-questionnaire-translation.mjs --check   fail if either is stale
 */

import { readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import process, { argv, stdout } from "node:process";
import { fileURLToPath } from "node:url";
import { formatSource } from "./format-source.mjs";
import { pin, unreleased } from "./grove-fhir-release.mjs";
import { requireKnownCatalog } from "./translatable-texts-catalog.mjs";

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const source = await unreleased(
  "catalog/questionnaire-translatable-texts.json",
);
requireKnownCatalog(source, pin.version);
const { translationExtension, skippedItems, texts } = source;
const revision = pin.unreleased.commit;
const cases = await unreleased("questionnaire/fixtures/translation/cases.json");

const catalog = `//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run \`pnpm run generate:translation\` after changing the generator or grove-fhir.json.
//

/** One step from an element towards a text: a member, or a selection among its entries. */
export type TranslatableTextStep =
  | string
  | { readonly extension: string }
  | { readonly contained: string }
  | { readonly resolve: "answerValueSet" | "valueCanonical" }
  | { readonly repeat: string }
  | { readonly unless: string }
  | { readonly unlessSystem: string };

/** Where a Questionnaire holds the texts a participant sees. */
export interface TranslatableTextsCatalog {
  /** The Grove FHIR commit the catalog comes from. */
  readonly revision: string;
  readonly translationExtension: string;
  readonly skippedItems: ReadonlyArray<{ readonly extension: string; readonly valueBoolean: boolean }>;
  readonly texts: ReadonlyArray<{ readonly id: string; readonly path: readonly TranslatableTextStep[] }>;
}

/** The Grove FHIR catalog of the Questionnaire texts a participant sees. */
export const questionnaireTranslatableTexts: TranslatableTextsCatalog = ${JSON.stringify({ revision, translationExtension, skippedItems, texts })};
`;

const outputs = [
  ["src/questionnaire-translation/catalog.generated.ts", catalog],
  ["fixtures/questionnaire-translation-cases.json", JSON.stringify(cases)],
];
for (const [name, content] of outputs) {
  const path = join(PACKAGE_ROOT, name);
  const formatted = await formatSource(path, content);
  if (!argv.includes("--check")) {
    await writeFile(path, formatted);
    stdout.write(`Wrote ${name}\n`);
  } else if ((await readFile(path, "utf8").catch(() => "")) === formatted) {
    stdout.write(`${name} current\n`);
  } else {
    stdout.write(`${name} is stale; run pnpm run generate:translation\n`);
    process.exitCode = 1;
  }
}
