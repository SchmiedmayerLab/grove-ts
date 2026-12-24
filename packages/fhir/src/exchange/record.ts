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
import { utcInstant } from "./instant.js";
import { SHARED, type Producer } from "./producer.js";

const PROVIDERS = "https://grovealliance.org/fhir/providers";

export type ProviderCode = "google-health-api" | "oura" | "withings";

type Body<Resource> = Omit<
  Resource,
  "extension" | "id" | "identifier" | "subject"
>;

/** One output of a record, without the identities and links the record adds. */
export interface RecordOutput {
  /** The output role of the guide's catalog, such as `step-count`. */
  readonly role: string;
  /** The registered format of a recording document, which names its source artifact. */
  readonly format?: string;
  readonly resource: Body<R4.DocumentReference> | Body<R4.Observation>;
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
  const { mint, subject, applicationUrl, entries } = producer[SHARED];
  if (draft.outputs.length === 0) {
    throw new ConversionError(
      "invalid-payload",
      "outputs",
      "must not be empty.",
    );
  }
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
    draft.outputs.map(async ({ role, format, resource }) => {
      const key = await mint("provider-output", [
        ...components,
        role,
        "single",
      ]);
      const artifact =
        format === undefined
          ? []
          : [await mint("provider-artifact", [...components, format, "0"])];
      return keyedEntry(key, {
        ...resource,
        identifier: [sourceRecord, key, ...artifact],
        subject,
        extension: [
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
    applicationUrl,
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
    // A copy, so a caller that edits it changes neither the producer nor its later records.
    bundle: structuredClone<R4.Bundle>({
      resourceType: "Bundle",
      meta: {
        profile: [`${MOBILE}/StructureDefinition/grove-mobile-exchange-bundle`],
      },
      type: "collection",
      timestamp: instant,
      entry: [
        ...outputs,
        ...entries,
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
    }),
  };
};
