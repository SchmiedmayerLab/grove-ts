//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import { ConversionError, requireText } from "./error.js";
import {
  keyedEntry,
  MOBILE,
  recordContentDigest,
  requireIdentifier,
  type BusinessIdentifier,
} from "./identity.js";
import type { Producer } from "./producer.js";

const PROVIDERS = "https://grovealliance.org/fhir/providers";

export type ProviderCode = "google-health-api" | "oura" | "withings";

/** One Observation of a record, without the identities and links the record adds. */
export interface RecordOutput {
  /** The output role of the guide's catalog, such as `step-count`. */
  readonly role: string;
  readonly resource: R4.Observation;
}

export interface RecordDraft {
  readonly provider: ProviderCode;
  readonly sourceToken: string;
  /** The provider's complete key space, which the native identifier is unique in. */
  readonly scope: BusinessIdentifier;
  readonly nativeId: string;
  readonly recordedAt: Date;
  readonly outputs: readonly RecordOutput[];
}

/** One source record as a FHIR exchange Bundle. */
export interface ExchangeRecord {
  readonly bundle: R4.Bundle;
  /** Names the source record in every version. */
  readonly sourceRecord: R4.Identifier;
  /** Equal for an exact retry, different for changed content. */
  readonly version: R4.Identifier;
}

/** The instant in UTC at millisecond precision, without trailing fraction zeros. */
export const utcInstant = (date: Date): string => {
  const year = date.getUTCFullYear();
  if (!(year >= 1 && year <= 9999)) {
    throw new ConversionError(
      "invalid-configuration",
      "recordedAt",
      "must be a valid date in the years 1 to 9999.",
    );
  }
  const [seconds = "", milliseconds = ""] = date
    .toISOString()
    .slice(0, -1)
    .split(".");
  const fraction = milliseconds.replace(/0{1,3}$/u, "");
  return fraction === "" ? `${seconds}Z` : `${seconds}.${fraction}Z`;
};

const conversionProvenance = (
  sourceRecord: R4.Identifier,
  targets: readonly string[],
  assembler: string,
  instant: string,
): R4.Provenance => ({
  resourceType: "Provenance",
  meta: {
    profile: [
      `${PROVIDERS}/StructureDefinition/providers-conversion-provenance`,
    ],
  },
  target: targets.map((reference) => ({ reference })),
  occurredDateTime: instant,
  recorded: instant,
  activity: {
    coding: [
      {
        code: "transform",
        display: "Transform/Translate Record Lifecycle Event",
        system: "http://terminology.hl7.org/CodeSystem/iso-21089-lifecycle",
      },
    ],
  },
  agent: [
    {
      type: {
        coding: [
          {
            code: "assembler",
            display: "Assembler",
            system:
              "http://terminology.hl7.org/CodeSystem/provenance-participant-type",
          },
        ],
      },
      who: { reference: assembler },
    },
  ],
  entity: [{ role: "source", what: { identifier: sourceRecord } }],
});

/** Adds the identities, links and Provenance to a record's outputs and bundles them. */
export const assembleRecord = async (
  producer: Producer,
  draft: RecordDraft,
): Promise<ExchangeRecord> => {
  const { mint } = producer;
  const instant = utcInstant(draft.recordedAt);
  const scope = requireIdentifier("scope", draft.scope);
  const components = [
    draft.provider,
    draft.sourceToken,
    scope.system,
    scope.value,
    requireText("invalid-payload", "id", draft.nativeId),
  ];
  const sourceRecord = await mint("provider-record", components);
  const outputs = await Promise.all(
    draft.outputs.map(async ({ role, resource }) => {
      const key = await mint("provider-output", [
        ...components,
        role,
        "single",
      ]);
      return keyedEntry(key, {
        ...resource,
        identifier: [sourceRecord, key],
        subject: producer.subject,
        extension: [
          ...producer.studyUrls.map((reference) => ({
            url: "http://hl7.org/fhir/StructureDefinition/workflow-researchStudy",
            valueReference: { reference, type: "ResearchStudy" },
          })),
          {
            url: `${PROVIDERS}/StructureDefinition/provider`,
            valueCode: draft.provider,
          },
          {
            url: `${PROVIDERS}/StructureDefinition/provider-source-type`,
            valueCode: `${draft.provider}/${draft.sourceToken}`,
          },
        ],
      });
    }),
  );
  const provenance = conversionProvenance(
    sourceRecord,
    outputs.map((output) => output.fullUrl),
    producer.applicationUrl,
    instant,
  );
  const version = await mint("record-version", [
    sourceRecord.system,
    sourceRecord.value,
    await recordContentDigest(
      provenance,
      outputs.flatMap(({ resource }) => resource ?? []),
    ),
  ]);
  return {
    sourceRecord,
    version,
    bundle: {
      resourceType: "Bundle",
      meta: {
        profile: [`${MOBILE}/StructureDefinition/grove-mobile-exchange-bundle`],
      },
      type: "collection",
      timestamp: instant,
      entry: [
        ...outputs,
        ...producer.entries,
        await keyedEntry(version, {
          ...provenance,
          extension: [
            {
              url: `${MOBILE}/StructureDefinition/grove-record-version`,
              valueIdentifier: version,
            },
          ],
        }),
      ],
    },
  };
};
