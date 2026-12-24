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
  contentDigest,
  fullUrl,
  mintWith,
  recordContentDigest,
  type IdentityKind,
} from "../src/exchange/identity.js";
import { createProducer, type ProducerOptions } from "../src/exchange/index.js";
import {
  assembleRecord,
  utcInstant,
  type RecordDraft,
} from "../src/exchange/record.js";
import { bundleSchema } from "../src/index.js";
import vectors from "./resources/exchange-protocol.json" with { type: "json" };

const RECORD_VERSION =
  "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-record-version";
const testKey = Uint8Array.from({ length: 32 }, (_, index) => index);
const system = "https://study.example.org/fhir/identifiers/participant";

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

const enrollment = {
  study: { system: "https://study.example.org/studies", value: "heart" },
  protocolUrl: "https://study.example.org/protocols/heart",
  protocolVersion: "3",
  enrollment: { system: "https://study.example.org/enrollments", value: "e-1" },
};

const draft: RecordDraft = {
  provider: "withings",
  sourceToken: "getmeas:1",
  scope: { system: "https://study.example.org/withings", value: "acct-1" },
  nativeId: "4759723856",
  recordedAt: new Date("2026-08-20T17:31:05.120Z"),
  outputs: [
    {
      role: "body-weight",
      resource: {
        resourceType: "Observation",
        status: "final",
        code: { coding: [{ system: "http://loinc.org", code: "29463-7" }] },
        effectiveDateTime: "2026-08-20T08:25:00-07:00",
        valueQuantity: {
          value: 72.5,
          unit: "kg",
          system: "http://unitsofmeasure.org",
          code: "kg",
        },
      },
    },
  ],
};

const resources = <Type extends R4.FhirResource["resourceType"]>(
  bundle: R4.Bundle,
  type: Type,
): Array<Extract<R4.FhirResource, { resourceType: Type }>> =>
  (bundle.entry ?? []).flatMap(({ resource }) =>
    resource?.resourceType === type
      ? [resource as Extract<R4.FhirResource, { resourceType: Type }>]
      : [],
  );

describe("exchange protocol vectors", () => {
  test.each(vectors.identities)("mints the identity $id", async (vector) => {
    const mint = await mintWith({
      root: "https://study.example.org/fhir",
      keyId: "test-key",
      epoch: 1,
      key: testKey,
    });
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
  test.each<[string, Partial<ProducerOptions>]>([
    ["identity.root", { identity: { ...options.identity, root: "study" } }],
    ["identity.keyId", { identity: { ...options.identity, keyId: "a:b" } }],
    ["identity.epoch", { identity: { ...options.identity, epoch: 0 } }],
    [
      "identity.key",
      { identity: { ...options.identity, key: new Uint8Array(31) } },
    ],
    ["identity.key", { identity: { ...options.identity, key: testKey } }],
    ["subject.system", { subject: { system: "participant", value: "1" } }],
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
    ["subject.value", { subject: { system, value: "\uD800" } }],
    ["application.name", { application: { name: " ", version: "1" } }],
    ["host.model", { host: { operatingSystemVersion: "1", model: "" } }],
    ["studies", { studies: [enrollment, enrollment] }],
    [
      "studies[0].protocolUrl",
      { studies: [{ ...enrollment, protocolUrl: "heart" }] },
    ],
  ])("refuses a faulty %s", async (path, change) => {
    await expect(
      createProducer({ ...options, ...change }),
    ).rejects.toMatchObject({
      name: "ConversionError",
      code: "invalid-configuration",
      path,
    });
  });

  test("does not need a host", async () => {
    const { bundle } = await assembleRecord(
      await createProducer({ ...options, host: undefined }),
      draft,
    );
    expect(resources(bundle, "Device")).toHaveLength(1);
    expect(resources(bundle, "Device")[0]).not.toHaveProperty("parent");
  });
});

describe("assembleRecord", () => {
  test("bundles a record whose references resolve", async () => {
    const second = {
      ...enrollment,
      study: { ...enrollment.study, value: "sleep" },
      enrollment: { ...enrollment.enrollment, value: "e-2" },
    };
    const producer = await createProducer({
      ...options,
      studies: [enrollment, second],
    });
    const { bundle, version, sourceRecord } = await assembleRecord(
      producer,
      draft,
    );
    expect(bundleSchema.safeParse(bundle).error).toBeUndefined();
    // Both studies follow one protocol revision, so its PlanDefinition is stated once.
    expect(bundle.entry?.map(({ resource }) => resource?.resourceType)).toEqual(
      [
        "Observation",
        "ResearchStudy",
        "PlanDefinition",
        "ResearchSubject",
        "ResearchStudy",
        "ResearchSubject",
        "Device",
        "Device",
        "Provenance",
      ],
    );
    const urls = new Set(bundle.entry?.map((entry) => entry.fullUrl));
    expect(urls.size).toBe(bundle.entry?.length);
    const references = [
      ...JSON.stringify(bundle).matchAll(/"reference":"([^"]+)"/gu),
    ].map(([, reference]) => reference);
    expect(references).toHaveLength(9);
    expect(references.filter((reference) => !urls.has(reference))).toEqual([]);
    const [provenance] = resources(bundle, "Provenance");
    expect(provenance?.recorded).toBe("2026-08-20T17:31:05.12Z");
    expect(provenance?.extension?.[0]?.valueIdentifier).toEqual(version);
    expect(provenance?.entity?.[0]?.what.identifier).toEqual(sourceRecord);
  });

  test("keys every shared node by its content", async () => {
    const producer = await createProducer({
      ...options,
      studies: [enrollment],
    });
    const mint = await mintWith(options.identity);
    for (const { resource } of producer.entries) {
      const node = resource as R4.Device | R4.ResearchStudy;
      const key = node.identifier?.at(-1);
      const rest = node.identifier?.slice(0, -1);
      const body = { ...node, identifier: rest?.length ? rest : undefined };
      const roles = {
        PlanDefinition: "plan-definition",
        ResearchStudy: "research-study",
        ResearchSubject: "research-subject",
      };
      const role =
        node.resourceType === "Device"
          ? node.meta?.profile?.[0]?.replace(/^.*grove-(.*)-device$/u, "$1")
          : roles[node.resourceType];
      expect(key).toEqual(
        await mint(
          node.resourceType === "Device"
            ? "device-snapshot"
            : "context-snapshot",
          [system, "participant-001", role ?? "", await contentDigest(body)],
        ),
      );
    }
  });

  test("repeats the version of a retry and changes it with the content", async () => {
    const producer = await createProducer(options);
    const { version } = await assembleRecord(producer, draft);
    const versionOf = async (change: Partial<RecordDraft>) =>
      (await assembleRecord(producer, { ...draft, ...change })).version.value;
    expect(await versionOf({})).toBe(version.value);
    expect(await versionOf({ recordedAt: new Date(0) })).not.toBe(
      version.value,
    );
    expect(await versionOf({ nativeId: "2" })).not.toBe(version.value);
  });

  test("refuses an identifier UTF-8 cannot state and an unusable instant", async () => {
    const producer = await createProducer(options);
    await expect(
      assembleRecord(producer, { ...draft, nativeId: "a\uDC00" }),
    ).rejects.toMatchObject({ code: "invalid-payload", path: "id" });
    await expect(
      assembleRecord(producer, { ...draft, recordedAt: new Date(Number.NaN) }),
    ).rejects.toMatchObject({ path: "recordedAt" });
  });

  test.each([
    ["2026-10-03T10:30:00.000Z", "2026-10-03T10:30:00Z"],
    ["2026-10-03T10:30:00.500Z", "2026-10-03T10:30:00.5Z"],
    ["2026-10-03T10:30:00.251Z", "2026-10-03T10:30:00.251Z"],
  ])("writes the instant %s as %s", (input, output) => {
    expect(utcInstant(new Date(input))).toBe(output);
  });
});
