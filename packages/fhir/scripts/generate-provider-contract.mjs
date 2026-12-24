//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Projects the pinned Grove FHIR release into the measurements and source rows of the connected
 * providers.
 *
 *   node scripts/generate-provider-contract.mjs           rewrite the contract
 *   node scripts/generate-provider-contract.mjs --check   fail if it is stale
 */

import { readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import process, { argv, stdout } from "node:process";
import { fileURLToPath } from "node:url";
import { formatSource } from "./format-source.mjs";
import { contract, pin, verifyRelease } from "./grove-fhir-release.mjs";

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = join(PACKAGE_ROOT, "src/providers/contract.generated.ts");

await verifyRelease();
const { value: adapter } = await contract("catalog/providers-adapter.json");
const { value: catalog } = await contract("catalog/measurement-catalog.json");
for (const { version } of [adapter, catalog]) {
  if (version !== pin.version) {
    throw new Error(
      `A catalog has the version ${version}, not ${pin.version}.`,
    );
  }
}

const coding = ({ system, code, display }) => ({
  system,
  code,
  ...(display === undefined ? {} : { display }),
});

const quantity = ({ system, code, unit, valueDomain }) => {
  const { minimum, maximum, integerOnly } = valueDomain ?? {};
  for (const bound of [minimum, maximum]) {
    if (bound && bound.inclusive !== true) {
      throw new Error(`A bound of ${code} is not inclusive.`);
    }
  }
  return {
    unit: { unit, system, code },
    ...(minimum && { minimum: minimum.value }),
    ...(maximum && { maximum: maximum.value }),
    ...(integerOnly && { integer: true }),
  };
};

const profileUrl = ({ owner = "mobile", profile }) => {
  const root = catalog.canonicalRoot.replace("/mobile/", "/" + owner + "/");
  return `${root}/${profile}`;
};

/** Only the facts of a measurement a converter states; coded results are not converted. */
const measurement = (row) => ({
  profile: profileUrl(row),
  codes: [row.code, ...(row.requiredCodings ?? [])]
    .filter(
      (entry, index, all) =>
        all.findIndex(
          ({ system, code }) => system === entry.system && code === entry.code,
        ) === index,
    )
    .map(coding),
  ...(row.category && { category: coding(row.category) }),
  effective: row.effective,
  ...(row.quantity && { quantity: quantity(row.quantity) }),
  ...(row.method && {
    method: { code: row.method.code, display: row.method.display },
  }),
  ...(row.valueKind === "components" && {
    components: row.components.map((component) => ({
      id: component.id,
      code: coding(component),
      quantity: quantity(component.quantity),
    })),
  }),
});

const rows = new Map(catalog.measurements.map((row) => [row.id, row]));
const used = new Set();
const element = ({ path, measurementIds = [], aggregationMethod = {} }) => {
  if (measurementIds.length > 1) {
    throw new Error(`${path} names several measurements.`);
  }
  const [id] = measurementIds;
  if (id === undefined) return { path };
  const row = rows.get(id);
  if (row.valueKind !== "quantity" && row.valueKind !== "components") {
    return { path };
  }
  used.add(id);
  const method = aggregationMethod[id];
  return { path, measurement: id, ...(method && { method }) };
};

const sources = Object.fromEntries(
  adapter.providers.map((provider) => [
    provider.id,
    {
      profile: provider.observationProfile,
      tokens: Object.fromEntries([
        ...provider.sourceTypes.map(({ token, elements }) => [
          token,
          elements.map(element),
        ]),
        ...(provider.groupedMappings ?? []).map(
          ({ token, measurementIds, outputRole }) => [
            token,
            [
              {
                ...element({ path: "measure-group", measurementIds }),
                role: outputRole,
              },
            ],
          ],
        ),
      ]),
    },
  ]),
);
const measurements = Object.fromEntries(
  [...used].toSorted().map((id) => [id, measurement(rows.get(id))]),
);

const source = await formatSource(
  OUTPUT,
  `//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run \`pnpm run generate:providers\` after changing the generator or grove-fhir.json.
//

import type { Measurement, ProviderSources } from "./contract.js";

/** The measurements the connected providers report, from the Grove FHIR ${pin.version} release. */
export const measurements: Readonly<Record<string, Measurement>> = ${JSON.stringify(measurements)};

/** The source rows of each provider, from the Grove FHIR ${pin.version} release. */
export const sources: ProviderSources = ${JSON.stringify(sources)};
`,
);

if (argv.includes("--check")) {
  const current = await readFile(OUTPUT, "utf8").catch(() => "");
  if (current === source) {
    stdout.write(`Provider contract of Grove FHIR ${pin.version} current\n`);
  } else {
    stdout.write(`${OUTPUT} is stale; run pnpm run generate:providers\n`);
    process.exitCode = 1;
  }
} else {
  await writeFile(OUTPUT, source);
  stdout.write(`Wrote ${used.size} measurements\n`);
}
