//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import {
  canonicalJson,
  fullUrl,
  mintWith,
  recordContentDigest,
  type IdentityKind,
} from "../src/exchange/identity.js";
import { createProducer, type ProducerOptions } from "../src/exchange/index.js";
import { utcInstant } from "../src/exchange/instant.js";
import { producerWith } from "../src/exchange/producer.js";
import { assembleRecord, type RecordDraft } from "../src/exchange/record.js";
import { bundleSchema } from "../src/index.js";
import vectors from "./resources/exchange-protocol.json" with { type: "json" };
import golden from "./resources/exchange-records.json" with { type: "json" };

const RECORD_VERSION =
  "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-record-version";
const testKey = Uint8Array.from({ length: 32 }, (_, index) => index);
const system = "https://study.example.org/fhir/identifiers/participant";
const testIdentity = {
  root: "https://study.example.org/fhir",
  keyId: "test-key",
  epoch: 1,
  key: testKey,
};

const options = {
  identity: {
    root: "https://study.example.org/fhir",
    keyId: "study-1",
    epoch: 1,
    key: new Uint8Array(32).fill(0x43),
  },
  subject: { system, value: "participant-001" },
  application: { name: "Study Backend", version: "1.4.0", build: "7" },
  host: { operatingSystemVersion: "6.1", productType: "arm64" },
} satisfies ProducerOptions;

const fullHost = {
  operatingSystemVersion: "6.1",
  operatingSystemName: "Linux",
  operatingSystemBuild: "b1",
  productType: "arm64",
  name: "srv",
  model: "m",
  manufacturer: "x",
};
const bareOptions = {
  subject: options.subject,
  application: { name: "Study Backend", version: "1.4.0" },
};

const observation = (
  adapter: string,
  measurement: string,
  code: R4.Coding,
  effective: Partial<R4.Observation>,
  valueQuantity: R4.Quantity,
): RecordDraft["outputs"][number]["resource"] => ({
  resourceType: "Observation",
  meta: {
    profile: [
      `https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-${measurement}`,
      `https://grovealliance.org/fhir/${adapter}/StructureDefinition/${adapter}-observation`,
    ],
  },
  status: "final",
  code: { coding: [code] },
  ...effective,
  valueQuantity: { ...valueQuantity, system: "http://unitsofmeasure.org" },
});

const effectivePeriod = {
  start: "2026-08-20T04:00:00-07:00",
  end: "2026-08-21T04:00:00-07:00",
};

/** The drafts of the golden records: every host member with two outputs, and no host. */
const activity: RecordDraft = {
  provider: "oura",
  sourceToken: "daily_activity",
  scope: { system: "https://study.example.org/oura", value: "global" },
  nativeId: "doc-é😀",
  recordedAt: new Date("2026-08-21T12:00:00.500Z"),
  outputs: [
    {
      role: "step-count",
      resource: observation(
        "oura",
        "step-count",
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-mobile-measurement",
          code: "step-count-total",
          display: "Step count total",
        },
        { effectivePeriod },
        { value: 1042, unit: "steps", code: "{steps}" },
      ),
    },
    {
      role: "distance",
      resource: observation(
        "oura",
        "distance",
        { system: "http://loinc.org", code: "103208-5" },
        { effectivePeriod },
        { value: 4820.5, unit: "m", code: "m" },
      ),
    },
  ],
};

const heartRate: RecordDraft = {
  provider: "withings",
  sourceToken: "getmeas:11",
  scope: { system: "https://study.example.org/withings", value: "acct-1" },
  nativeId: "1",
  recordedAt: new Date("2026-08-20T17:31:05.000Z"),
  outputs: [
    {
      role: "heart-rate",
      resource: {
        ...observation(
          "withings",
          "heart-rate",
          { system: "http://loinc.org", code: "8867-4" },
          { effectiveDateTime: "2026-08-20T08:30:00.251-07:00" },
          { value: 72, unit: "beats/minute", code: "/min" },
        ),
        category: [
          {
            coding: [
              {
                system:
                  "http://terminology.hl7.org/CodeSystem/observation-category",
                code: "vital-signs",
                display: "Vital Signs",
              },
            ],
          },
        ],
      },
    },
  ],
};

describe("exchange protocol vectors", () => {
  test.each(vectors.identities)("mints the identity $id", async (vector) => {
    const mint = await mintWith(testIdentity);
    const identifier = await mint(
      vector.identityKind as IdentityKind,
      vector.components,
    );
    expect(identifier.value).toBe(vector.value);
    expect(identifier.system).toBe(
      `https://study.example.org/fhir/NamingSystem/grove-${vector.identityKind}-v0/test-key/1`,
    );
  });

  test.each(vectors.fullUrls)("derives the fullUrl $id", async (vector) => {
    expect(await fullUrl(vector)).toBe(vector.fullUrl);
  });

  test("writes canonical JSON", () => {
    const vector = vectors.canonicalJson.find(
      ({ id }) => id === "members-and-escapes",
    );
    expect(canonicalJson(JSON.parse(vector?.input ?? ""))).toBe(
      vector?.canonical,
    );
  });

  test("digests a record without its ids and its own version", async () => {
    // The other vector differs only in the lexeme 72.0, which a JavaScript number cannot hold.
    const vector = vectors.recordContents.find(
      ({ id }) => id === "heart-rate-72",
    );
    const parse = (text: string): Record<string, unknown> => {
      const resource = JSON.parse(text) as {
        extension?: R4.Extension[];
      } & Record<string, unknown>;
      const extension = resource.extension?.filter(
        ({ url }) => url !== RECORD_VERSION,
      );
      return {
        ...resource,
        id: undefined,
        extension: extension?.length === 0 ? undefined : extension,
      };
    };
    expect(
      await recordContentDigest(
        parse(vector?.provenance ?? ""),
        (vector?.outputs ?? []).map(parse),
      ),
    ).toBe(vector?.recordContentDigest);
  });
});

describe("createProducer", () => {
  const { identity } = options;
  test.each<[string, object]>([
    ["identity", { identity: undefined }],
    ["identity.root", { identity: { ...identity, root: "study" } }],
    ["identity.keyId", { identity: { ...identity, keyId: "a:b" } }],
    ["identity.epoch", { identity: { ...identity, epoch: 0 } }],
    ["identity.epoch", { identity: { ...identity, epoch: 1.5 } }],
    ["identity.key", { identity: { ...identity, key: new Uint8Array(31) } }],
    ["identity.key", { identity: { ...identity, key: testKey } }],
    ["identity.key", { identity: { ...identity, key: testKey.buffer } }],
    ["subject.system", { subject: { system: "participant", value: "1" } }],
    [
      "subject.system",
      { subject: { system: "https://example\u017F.org", value: "1" } },
    ],
    [
      "subject.system",
      {
        subject: {
          system:
            "https://study.example.org/fhir/NamingSystem/grove-provider-record-v0/study-1/1",
          value: "1",
        },
      },
    ],
    [
      "subject.system",
      {
        subject: {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-identifier-role",
          value: "1",
        },
      },
    ],
    ["subject.value", { subject: { system, value: "\uD800" } }],
    ["application.version", { application: { name: "Study Backend" } }],
    ["application.name", { application: { name: 5, version: "1" } }],
    ["host.operatingSystemVersion", { host: {} }],
    ["host.model", { host: { operatingSystemVersion: "1", model: "" } }],
  ])("refuses a faulty %s", async (path, change) => {
    await expect(
      createProducer({ ...options, ...change }),
    ).rejects.toMatchObject({
      name: "ConversionError",
      code: "invalid-configuration",
      path,
    });
  });

  test("copies the key and ignores a trailing slash of the root", async () => {
    const key = identity.key.slice();
    const producer = await createProducer({
      ...options,
      identity: { ...identity, key, root: `${identity.root}/` },
    });
    key.fill(0);
    const { version } = await assembleRecord(producer, activity);
    expect(version).toEqual(
      (await assembleRecord(await createProducer(options), activity)).version,
    );
  });
});

describe("assembleRecord", () => {
  test.each([
    ["activity", { ...options, host: fullHost }, activity],
    ["heartRate", bareOptions, heartRate],
  ] as const)("writes the golden record %s", async (name, producer, draft) => {
    const { bundle, sourceRecord, version } = await assembleRecord(
      await producerWith(await mintWith(testIdentity), producer),
      draft,
    );
    expect(bundle).toStrictEqual(golden[name]);
    expect(bundleSchema.safeParse(bundle).error).toBeUndefined();
    const provenance = bundle.entry?.at(-1);
    expect(provenance?.extension?.[0]?.valueIdentifier).toEqual(version);
    expect(provenance?.resource).toMatchObject({
      entity: [{ what: { identifier: sourceRecord } }],
    });
  });

  test("repeats the version of a retry and changes it with the content", async () => {
    const producer = await createProducer(options);
    const versionOf = async (change: Partial<RecordDraft>) =>
      (await assembleRecord(producer, { ...activity, ...change })).version
        .value;
    const version = await versionOf({});
    const [steps, distance] = activity.outputs;
    if (!steps || !distance) throw new Error("The draft has two outputs.");
    const corrected = {
      ...steps,
      resource: { ...steps.resource, valueQuantity: { value: 1043 } },
    };
    expect(await versionOf({})).toBe(version);
    const changes = [
      { outputs: [corrected, distance] },
      { outputs: [distance, steps] },
      { recordedAt: new Date(0) },
      { nativeId: "2" },
    ];
    const versions = await Promise.all(changes.map(versionOf));
    expect(new Set([version, ...versions]).size).toBe(changes.length + 1);
  });

  test("keeps its records apart from what a caller does to one", async () => {
    const producer = await createProducer(options);
    const { bundle, version } = await assembleRecord(producer, activity);
    for (const { resource } of bundle.entry ?? []) {
      const node = resource as R4.Observation | R4.Device;
      if (node.resourceType === "Device") delete node.meta;
      else if (node.subject) node.subject.display = "changed";
    }
    const retry = await assembleRecord(producer, activity);
    expect(retry.version).toEqual(version);
    expect(JSON.stringify(retry.bundle)).not.toContain("changed");
    expect(
      retry.bundle.entry?.every(({ resource }) => resource?.meta !== undefined),
    ).toBe(true);
  });

  test.each<[string, object, string]>([
    ["id", { nativeId: "a\uDC00" }, "invalid-payload"],
    ["recordedAt", { recordedAt: new Date(Number.NaN) }, "invalid-payload"],
    ["recordedAt", { recordedAt: "2026-08-21" }, "invalid-payload"],
    ["recordedAt", { recordedAt: new Date(-1e14) }, "invalid-payload"],
    ["outputs", { outputs: [] }, "invalid-payload"],
    ["provider-record", { sourceToken: "" }, "invalid-payload"],
    [
      "scope.system",
      { scope: { system: "account", value: "1" } },
      "invalid-configuration",
    ],
  ])("refuses a faulty %s", async (path, change, code) => {
    await expect(
      assembleRecord(await createProducer(options), { ...activity, ...change }),
    ).rejects.toMatchObject({ name: "ConversionError", code, path });
  });

  test.each([
    ["2026-10-03T10:30:00.000Z", "2026-10-03T10:30:00Z"],
    ["2026-10-03T10:30:00.500Z", "2026-10-03T10:30:00.5Z"],
    ["2026-10-03T10:30:00.251Z", "2026-10-03T10:30:00.251Z"],
  ])("writes the instant %s as %s", (input, output) => {
    expect(utcInstant(new Date(input))).toBe(output);
  });
});
