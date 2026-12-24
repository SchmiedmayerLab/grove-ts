//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import { createProducer, type Producer } from "../../src/exchange/index.js";
import type { ConversionResult } from "../../src/providers/conversion.js";

/** The producer of Grove Swift's provider tests, so both write the same records. */
const IDENTIFIERS =
  "https://grovealliance.org/fhir/testing/identifiers/providers";

export const producer: Promise<Producer> = createProducer({
  identity: {
    root: IDENTIFIERS,
    keyId: "provider-test",
    epoch: 1,
    key: new Uint8Array(32).fill(0x43),
  },
  subject: { system: `${IDENTIFIERS}/participant`, value: "one" },
  application: { name: "Provider worker", version: "1" },
  host: {
    operatingSystemVersion: "1",
    productType: "server",
    name: "Worker",
    manufacturer: "Example",
  },
});

export const account = {
  system: `${IDENTIFIERS}/account`,
  value: "account-one",
};

/** 2027-01-15T08:01:00Z, a minute after the source date of most of Swift's records. */
export const recordedAt = new Date(1_800_000_060_000);

export const observations = (result: ConversionResult): R4.Observation[] =>
  (result.record?.bundle.entry ?? []).flatMap(({ resource }) =>
    resource?.resourceType === "Observation"
      ? [resource as R4.Observation]
      : [],
  );

/** The recording methods a result's Observations state, each at the first extension. */
export const recordingMethods = (result: ConversionResult) =>
  observations(result).map(({ extension }) => {
    const [first, ...others] = extension ?? [];
    expect(others.some(({ valueCoding }) => valueCoding)).toBe(false);
    if (!first?.valueCoding) return undefined;
    expect(first.url).toBe(
      "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-recording-method",
    );
    return first.valueCoding;
  });

export const manualEntry = {
  system:
    "https://grovealliance.org/fhir/mobile/CodeSystem/grove-recording-method",
  code: "manual-entry",
  display: "Manual entry",
};
