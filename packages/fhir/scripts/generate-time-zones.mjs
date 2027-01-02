//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Writes the names of the IANA Time Zone Database. Intl takes them in any case, takes others
 * such as `PST`, and does not tell how a link name such as `US/Pacific` is spelled.
 *
 *   node scripts/generate-time-zones.mjs           rewrite the names
 *   node scripts/generate-time-zones.mjs --check   fail if they are stale
 */

import { readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import process, { argv, stdout } from "node:process";
import { fileURLToPath } from "node:url";
import { formatSource } from "./format-source.mjs";
import { archiveMembers, CACHE, download } from "./grove-fhir-release.mjs";

const RELEASE = {
  version: "2026f",
  sha256: "01b4a91cec5167ed48c11e8ab78f2048cead78ce94b0cafcad0ae8c5a3044d3d",
};

// `factory` is left out: it holds the placeholder of a computer whose zone is not set.
const FILES = [
  "africa",
  "antarctica",
  "asia",
  "australasia",
  "europe",
  "northamerica",
  "southamerica",
  "etcetera",
  "backward",
];

const archive = `tzdata${RELEASE.version}.tar.gz`;
const source = archiveMembers(
  await download(
    `https://data.iana.org/time-zones/releases/${archive}`,
    join(CACHE, archive),
    RELEASE.sha256,
  ),
  FILES,
).toString("utf8");

// `Zone NAME …` and `Link TARGET NAME`; the further lines of a zone start with a blank.
const names = source.split("\n").flatMap((line) => {
  const [keyword, first, second] = line.split(/\s+/u);
  if (keyword === "Zone") return [first];
  return keyword === "Link" ? [second] : [];
});

const content = `//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run \`pnpm run generate:time-zones\` after changing the generator.
//

/** The zone and link names of the IANA Time Zone Database ${RELEASE.version}. */
export const timeZoneNames: ReadonlySet<string> = new Set(${JSON.stringify(names.toSorted())});
`;

const name = "src/providers/time-zones.generated.ts";
const path = join(resolve(dirname(fileURLToPath(import.meta.url)), ".."), name);
const formatted = await formatSource(path, content);
if (!argv.includes("--check")) {
  await writeFile(path, formatted);
  stdout.write(`Wrote ${name}\n`);
} else if ((await readFile(path, "utf8").catch(() => "")) === formatted) {
  stdout.write(`${name} current\n`);
} else {
  stdout.write(`${name} is stale; run pnpm run generate:time-zones\n`);
  process.exitCode = 1;
}
