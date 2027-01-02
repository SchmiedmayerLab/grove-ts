//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Projects the pinned Grove FHIR catalogs into the constants of the exchange protocol and the
 * measurements and source rows of the connected providers.
 *
 *   node scripts/generate-provider-contract.mjs           rewrite the contract
 *   node scripts/generate-provider-contract.mjs --check   fail if it is stale
 */

import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import process, { argv, stdout } from "node:process";
import { fileURLToPath } from "node:url";
import { formatSource } from "./format-source.mjs";
import { pin, unreleased } from "./grove-fhir-release.mjs";

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const adapter = await unreleased("catalog/providers-adapter.json");
const catalog = await unreleased("catalog/measurement-catalog.json");
const exchange = await unreleased("catalog/exchange-protocol.json");
const mdc = await unreleased(
  "catalog/terminology/iso-11073-10101-concepts.json",
);
for (const { schemaVersion, version } of [adapter, catalog, exchange]) {
  if (schemaVersion !== 0) {
    throw new Error(
      `A catalog has the unknown schema version ${schemaVersion}.`,
    );
  }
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
  if (integerOnly) throw new Error(`${code} admits only integers.`);
  return {
    unit: { unit, system, code },
    ...(minimum && { minimum: minimum.value }),
    ...(maximum && { maximum: maximum.value }),
  };
};

const profileUrl = ({ owner = "mobile", profile }) => {
  const root = catalog.canonicalRoot.replace("/mobile/", "/" + owner + "/");
  return `${root}/${profile}`;
};

const AGGREGATION_METHODS =
  "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method";

/** The facts of a measurement an Observation states. */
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
    method: coding({ system: AGGREGATION_METHODS, ...row.method }),
  }),
  ...(row.valueKind === "codeableConcept" && {
    result: { system: row.resultCodeSystem, codes: row.allowedValues },
  }),
  ...(row.valueKind === "components" && {
    components: row.components.map((component) => ({
      id: component.id,
      code: coding(component),
      quantity: quantity(component.quantity),
    })),
  }),
});

/**
 * The shared activity of each type a provider documents, or `null` for a type without an output.
 * A provider that documents no types has none, and its text stands for the type.
 */
const activity = (
  {
    activityPath,
    activityCodeSystem,
    activityTypes = {},
    activityMapping = {},
    activityExclusions = [],
  },
  { allowedValues },
) => {
  const types = Object.keys(activityTypes);
  if (types.length > 0 !== Boolean(activityCodeSystem)) {
    throw new Error(`${activityPath} needs both types and a code system.`);
  }
  if (!allowedValues.includes("other")) {
    throw new Error("The workout measurement does not admit other.");
  }
  for (const [type, code] of Object.entries(activityMapping)) {
    if (!types.includes(type) || !allowedValues.includes(code)) {
      throw new Error(`${activityPath} maps ${type} to ${code}.`);
    }
  }
  return {
    path: activityPath,
    ...(activityCodeSystem && { system: activityCodeSystem }),
    types: Object.fromEntries([
      ...types.map((type) => [type, activityMapping[type] ?? "other"]),
      ...activityExclusions.map((type) => [type, null]),
    ]),
  };
};

const rows = new Map(catalog.measurements.map((row) => [row.id, row]));
const used = new Set();

/** An element with its measurement, or with the reason it has no output. */
const element = (token, { path, status, ...facts }) => {
  const { measurementIds = [], aggregationMethod = {} } = facts;
  if (status === "intentionally-unsupported") {
    const diagnostic = "mobile-input.intentionally-unsupported-source-type";
    return { path, omission: "not-admitted", diagnostic };
  }
  if (["deferred", "unmodeled"].includes(status)) {
    return { path, omission: "not-admitted" };
  }
  if (status === "mapped-standard") {
    return { path, omission: "not-yet-implemented" };
  }
  if (!["platform-exclusive", "supported"].includes(status)) {
    throw new Error(`${token} ${path} has the unknown status ${status}.`);
  }
  if (measurementIds.length !== 1) {
    throw new Error(`${token} ${path} does not name one measurement.`);
  }
  const [id] = measurementIds;
  const { valueKind } = rows.get(id);
  if (!["codeableConcept", "components", "quantity"].includes(valueKind)) {
    throw new Error(`${id} has the unknown value kind ${valueKind}.`);
  }
  used.add(id);
  const method = aggregationMethod[id];
  return {
    path,
    measurement: id,
    ...(method && {
      method: { system: AGGREGATION_METHODS, code: method },
    }),
    ...(facts.activityPath && { activity: activity(facts, rows.get(id)) }),
  };
};

const sources = Object.fromEntries(
  adapter.providers.map((provider) => [
    provider.id,
    {
      profile: provider.observationProfile,
      tokens: Object.fromEntries([
        ...provider.sourceTypes.map(({ token, elements }) => [
          token,
          elements.map((entry) => element(token, entry)),
        ]),
        ...(provider.groupedMappings ?? []).map(
          ({ token, status, measurementIds, outputRole }) => [
            token,
            [
              {
                ...element(token, {
                  path: "measure-group",
                  status,
                  measurementIds,
                }),
                role: outputRole,
              },
            ],
          ],
        ),
      ]),
    },
  ]),
);
const [manualEntry, ...others] = new Set(
  adapter.providers.flatMap(({ captureModes }) =>
    captureModes.map(({ recordingMethod }) =>
      JSON.stringify(coding(recordingMethod)),
    ),
  ),
);
if (others.length > 0) {
  throw new Error("The guide states manual entries with several codings.");
}
// The modules read, scale, pair and omit the providers' elements by hand. After a change of the guide,
// compare them with its provider rows and the measurements these name, then update this digest. The
// activity tables are left out, because the contract carries them.
const REVIEWED =
  "9c07a985f9ad9805dbc005260670f1b30a55b49ef7e6353de22cc0c2f7a3ae14";
const reviewed = [
  adapter.providers,
  [...used].toSorted().map((id) => rows.get(id)),
];
const digest = createHash("sha256")
  .update(
    JSON.stringify(reviewed, (key, value) =>
      /^activity(?:Types|Mapping|Exclusions)$/u.test(key) ? undefined : value,
    ),
  )
  .digest("hex");
if (digest !== REVIEWED) {
  throw new Error(
    `The guide states other provider rows or measurements, with the digest ${digest}. Review the modules against them.`,
  );
}
const measurements = Object.fromEntries(
  [...used].toSorted().map((id) => [id, measurement(rows.get(id))]),
);

/** The application version coding, with the MDC edition a producer sets before it keys the Device. */
const applicationVersionCoding = (() => {
  const { deviceVersion, concepts, system, schemaVersion } = mdc;
  if (schemaVersion !== 0) {
    throw new Error(
      `The MDC catalog has the unknown schema version ${schemaVersion}.`,
    );
  }
  const profile = profileUrl({
    profile: "grove-application-device",
  });
  const code = deviceVersion.profiles[profile]?.slices.applicationVersion;
  if (code === undefined || concepts[code] === undefined) {
    throw new Error(
      `The MDC catalog names no application version code for ${profile}.`,
    );
  }
  if (deviceVersion.producerRequiresVersion !== true) {
    throw new Error(
      "The MDC catalog no longer requires the edition of a producer.",
    );
  }
  const coding = {
    system,
    version: deviceVersion.edition,
    code,
    display: concepts[code].display,
  };
  for (const [name, value] of Object.entries(coding)) {
    if (typeof value !== "string" || value === "") {
      throw new Error(`The MDC catalog states no ${name} for ${code}.`);
    }
  }
  return coding;
})();

const { identityKinds, domain } = exchange.opaqueIdentity;
const minted = [
  "provider-record",
  "provider-output",
  "device-snapshot",
  "record-version",
];
const protocol = {
  identityDomain: domain,
  identityRoles: Object.fromEntries(
    minted.map((kind) => [
      kind,
      identityKinds.find((entry) => entry.kind === kind).identifierRole,
    ]),
  ),
  identifierRoleSystem: exchange.codeSystems.identifierRole,
  recordContentDomain: exchange.recordVersion.contentDomain,
  fullUrlNamespace: exchange.entryIdentity.fullUrl.namespace,
  bundleProfile: exchange.profiles.activeBundle,
  provenanceProfile: adapter.conversionProvenanceProfile,
  entryKeyExtension: exchange.extensions.entryKey,
  recordVersionExtension: exchange.extensions.recordVersion,
  providerExtension: adapter.providerExtension.url,
  sourceTypeExtension: adapter.sourceTypeExtension.url,
  applicationVersionCoding,
  manualEntry: {
    url: profileUrl({ profile: "grove-recording-method" }),
    valueCoding: JSON.parse(manualEntry),
  },
};

const diagnostics = exchange.producerDiagnostics
  .filter(
    ({ code, emittedBy }) =>
      emittedBy === "client" && code.startsWith("mobile-input."),
  )
  .map(({ code }) => code);

const HEADER = `//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run \`pnpm run generate:providers\` after changing the generator or grove-fhir.json.
//

`;
const outputs = {
  "src/exchange/protocol.generated.ts": `${HEADER}/** The constants of the Grove FHIR exchange protocol. */
export const protocol = ${JSON.stringify(protocol)} as const;
`,
  "src/providers/contract.generated.ts": `${HEADER}import type { Measurement, ProviderSources } from "./contract.js";

/** The guide's codes for a source element without an output, which a producer reports. */
export type OmissionDiagnostic = ${diagnostics.map((code) => JSON.stringify(code)).join(" | ")};

/** The measurements the connected providers report, from the Grove FHIR catalogs. */
export const measurements: Readonly<Record<string, Measurement>> = ${JSON.stringify(measurements)};

/** The source rows of each provider, from the Grove FHIR catalogs. */
export const sources: ProviderSources = ${JSON.stringify(sources)};
`,
};

for (const [name, text] of Object.entries(outputs)) {
  const path = join(PACKAGE_ROOT, name);
  const source = await formatSource(path, text);
  if (!argv.includes("--check")) {
    await writeFile(path, source);
    stdout.write(`Wrote ${name}\n`);
  } else if ((await readFile(path, "utf8").catch(() => "")) === source) {
    stdout.write(`${name} current\n`);
  } else {
    stdout.write(`${name} is stale; run pnpm run generate:providers\n`);
    process.exitCode = 1;
  }
}
