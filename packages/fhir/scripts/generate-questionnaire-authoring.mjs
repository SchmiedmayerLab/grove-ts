//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Projects the pinned Grove FHIR release into the data of `./questionnaire-authoring`.
 *
 *   node scripts/generate-questionnaire-authoring.mjs           rewrite the data
 *   node scripts/generate-questionnaire-authoring.mjs --check   fail if it is stale
 */

import { readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import process, { argv, stdout } from "node:process";
import { fileURLToPath } from "node:url";
import { formatSource } from "./format-source.mjs";
import {
  contract,
  guidePackage,
  pin,
  verifyRelease,
} from "./grove-fhir-release.mjs";

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = join(
  PACKAGE_ROOT,
  "src/questionnaire-authoring/data.generated.ts",
);
const CATALOG = "catalog/measurement-catalog.json";
const HEADER = `//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run \`pnpm run generate:authoring\` after changing the generator or grove-fhir.json.
//

`;

await verifyRelease();
const { value: catalog, sha256: catalogDigest } = await contract(CATALOG);
if (catalog.version !== pin.version) {
  throw new Error(`${CATALOG} has the version ${catalog.version}.`);
}
const questionnaire = await guidePackage("questionnaire");
const mobile = await guidePackage("mobile");
for (const guide of [questionnaire, mobile]) {
  if (!guide.fhirVersions.includes(catalog.fhirVersion)) {
    throw new Error(
      `${guide.reference.id} is not built for FHIR ${catalog.fhirVersion}.`,
    );
  }
}

const profileOf = async (guide, id, type) => {
  const profile = await guide.read(`StructureDefinition-${id}`);
  if (profile.id !== id || profile.type !== type) {
    throw new Error(`${id} is no ${type} profile.`);
  }
  return profile;
};
const elementById = (profile, id) =>
  profile.snapshot.element.find((element) => element.id === id);

const questionnaireProfile = await profileOf(
  questionnaire,
  "grove-questionnaire",
  "Questionnaire",
);
const responseProfile = await profileOf(
  questionnaire,
  "grove-questionnaire-response",
  "QuestionnaireResponse",
);

const subjectType = elementById(
  questionnaireProfile,
  "Questionnaire.subjectType",
);
if (
  subjectType?.min !== 1 ||
  subjectType.max !== "1" ||
  typeof subjectType.fixedCode !== "string"
) {
  throw new Error("The Questionnaire profile no longer fixes one subjectType.");
}

/** The Coding a slice fixes, the only kind of fixed value the data can carry. */
const fixedValueCoding = (slice, url) => {
  const coding = `${slice.id}.value[x]:valueCoding`;
  const fixed = new Map(
    questionnaireProfile.snapshot.element
      .filter(({ id }) => id.startsWith(`${slice.id}.`))
      .flatMap((element) =>
        Object.entries(element)
          .filter(([key]) => /^(?:fixed|pattern)[A-Z]/u.test(key))
          .map(([key, value]) => [`${element.id} ${key}`, value]),
      ),
  );
  const take = (key) => {
    const value = fixed.get(key);
    fixed.delete(key);
    return value;
  };
  const system = take(`${coding}.system fixedUri`);
  const code = take(`${coding}.code fixedCode`);
  if (
    (take(`${slice.id}.url fixedUri`) ?? url) !== url ||
    fixed.size > 0 ||
    (system === undefined) !== (code === undefined)
  ) {
    throw new Error(`${slice.id} fixes values the data cannot carry.`);
  }
  return code === undefined ? {} : { fixedValueCoding: { system, code } };
};

/** Every extension slice of the profile, also the ones it inherits, such as `hidden`. */
const extensions = questionnaireProfile.snapshot.element
  .filter(
    (element) =>
      element.sliceName !== undefined && element.path.endsWith(".extension"),
  )
  .map((slice) => {
    const [canonical, ...others] = slice.type.flatMap(
      (type) => type.profile ?? [],
    );
    if (canonical === undefined || others.length > 0) {
      throw new Error(`${slice.id} does not name exactly one extension.`);
    }
    const [url, version] = canonical.split("|");
    return {
      path: slice.path,
      name: slice.sliceName,
      url,
      ...(version === undefined ? {} : { version }),
      min: slice.min,
      max: slice.max,
      ...fixedValueCoding(slice, url),
    };
  });

/** The unit displays of the Home Vitals example's `unitOption` extensions, by system and code. */
const unitDisplays = async () => {
  const unitOption = extensions.find(
    ({ path, name }) =>
      path === "Questionnaire.item.extension" && name === "unitOption",
  );
  if (unitOption === undefined) {
    throw new Error("The Questionnaire profile has no unitOption slice.");
  }
  const example = await questionnaire.read(
    "examples/Questionnaire-GroveHomeVitalsExample",
  );
  const displays = new Map();
  const visit = (items) => {
    for (const item of items ?? []) {
      for (const { url, valueCoding } of item.extension ?? []) {
        if (url !== unitOption.url || valueCoding?.display === undefined)
          continue;
        const key = `${valueCoding.system}|${valueCoding.code}`;
        if ((displays.get(key) ?? valueCoding.display) !== valueCoding.display)
          throw new Error(`The Home Vitals example names ${key} twice.`);
        displays.set(key, valueCoding.display);
      }
      visit(item.item);
    }
  };
  visit(example.item);
  return displays;
};
const displays = await unitDisplays();

const coding = ({ system, code, display }) => ({
  system,
  code,
  ...(display === undefined ? {} : { display }),
});
const quantity = ({ system, code, unit }) => {
  const authoringDisplay = displays.get(`${system}|${code}`);
  return {
    system,
    code,
    unit,
    ...(authoringDisplay === undefined ? {} : { authoringDisplay }),
  };
};
const codedResult = ({ valueSet, resultCodes }, system) => ({
  valueSet,
  resultCodes: resultCodes.map((result) => coding({ ...result, system })),
});

const component = async (row, profile) => {
  const slice = elementById(profile, `Observation.component:${row.id}`);
  const cardinality = `${slice?.min}..${slice?.max}`;
  if (slice === undefined || (row.cardinality ?? cardinality) !== cardinality) {
    throw new Error(
      `The catalog and ${profile.id} disagree on the component ${row.id}.`,
    );
  }
  const facts = { id: row.id, code: coding(row), cardinality };
  if (row.quantity) return { ...facts, quantity: quantity(row.quantity) };
  const valueSet = await mobile.read(
    `ValueSet-${row.valueSet.split("/").at(-1)}`,
  );
  const [include, ...others] = valueSet.compose.include;
  if (valueSet.url !== row.valueSet || others.length > 0) {
    throw new Error(`${row.valueSet} does not draw on one code system.`);
  }
  return { ...facts, ...codedResult(row, include.system) };
};

const measurement = async (row) => {
  const profile = await profileOf(mobile, row.profile, "Observation");
  const components = [];
  for (const entry of row.components ?? []) {
    components.push(await component(entry, profile));
  }
  return {
    id: row.id,
    title: row.title,
    profile: profile.url,
    code: coding(row.code),
    ...(row.category ? { category: coding(row.category) } : {}),
    ...(row.requiredCodings
      ? { requiredCodings: row.requiredCodings.map(coding) }
      : {}),
    valueKind: row.valueKind,
    ...(row.quantity ? { quantity: quantity(row.quantity) } : {}),
    ...(row.valueSet ? codedResult(row, row.resultCodeSystem) : {}),
    components,
  };
};

const rows = catalog.measurements.toSorted((left, right) =>
  left.id < right.id ? -1 : 1,
);
const measurements = [];
for (const row of rows) {
  if (row.coverage.questionnaire === "supported")
    measurements.push(await measurement(row));
}

const data = {
  revision: pin.commit,
  fhirVersion: catalog.fhirVersion,
  catalog: { path: CATALOG, sha256: catalogDigest },
  packages: {
    questionnaire: questionnaire.reference,
    mobile: mobile.reference,
  },
  profiles: {
    questionnaire: questionnaireProfile.url,
    questionnaireResponse: responseProfile.url,
  },
  questionnaireSubjectType: subjectType.fixedCode,
  extensions,
  coverage: rows.map(({ id, coverage }) => ({
    id,
    status: coverage.questionnaire,
  })),
  measurements,
};
// The annotation makes the compiler check the data against the published types.
const source = await formatSource(
  OUTPUT,
  `${HEADER}import type { QuestionnaireAuthoringData } from "./schemas.js";

/** The Questionnaire authoring facts of the Grove FHIR ${pin.version} release. */
export const questionnaireAuthoringData: QuestionnaireAuthoringData = ${JSON.stringify(data)};
`,
);

if (argv.includes("--check")) {
  const current = await readFile(OUTPUT, "utf8").catch(() => "");
  if (current === source) {
    stdout.write(
      `Questionnaire authoring data of Grove FHIR ${pin.version} current\n`,
    );
  } else {
    stdout.write(`${OUTPUT} is stale; run pnpm run generate:authoring\n`);
    process.exitCode = 1;
  }
} else {
  await writeFile(OUTPUT, source);
  stdout.write(
    `Wrote ${measurements.length} measurements and ${extensions.length} extension slices\n`,
  );
}
