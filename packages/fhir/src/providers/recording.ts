//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { z } from "zod";
import { ConversionError, requireText } from "../exchange/error.js";
import type { BusinessIdentifier } from "../exchange/identity.js";
import { utcInstant } from "../exchange/instant.js";
import { SHARED } from "../exchange/producer.js";
import { assembleRecord } from "../exchange/record.js";
import {
  parsePayload,
  requireScope,
  type ConversionContext,
  type ConversionResult,
} from "./conversion.js";
import { period, timestamp } from "./timestamp.js";

/** The native streams the guide admits as recordings: provider and source token. */
const SOURCES = {
  "google-health-api/heart-rate": ["google-health-api", "heart-rate"],
  "oura/heartrate": ["oura", "heartrate"],
  "withings/activityIntraday": ["withings", "activityIntraday"],
  "withings/sleepIntraday": ["withings", "sleepIntraday"],
} as const;

export interface Recording {
  readonly source: keyof typeof SOURCES;
  /** The opaque key the application assigned to this recording and keeps for it. */
  readonly importKey: string;
  readonly title: string;
  /** The exact JSON response body of the provider, which the attachment's hash covers. */
  readonly bytes: Uint8Array;
  /** Where the application stores the bytes, relative to the Bundle. */
  readonly path: string;
  /** The period the recording covers, as RFC 3339 timestamps, if known. */
  readonly period?: { readonly start: string; readonly end: string };
  /**
   * The application's assertion that the payload may travel: authorized as it is, or checked and
   * freed of what must not be disclosed. The conversion does neither.
   */
  readonly admission:
    | "caller-authorized-opaque-payload"
    | "verified-sanitized-input";
}

export interface RecordingContext extends ConversionContext {
  /** The provider's key space: the account, or for Oura the global document key space. */
  readonly scope: BusinessIdentifier;
}

const descriptor = z.object({
  source: z.literal(
    Object.keys(SOURCES) as ReadonlyArray<keyof typeof SOURCES>,
  ),
  importKey: z.string(),
  title: z.string(),
  bytes: z.instanceof(Uint8Array),
  // Segments of plain characters, none of them a dot segment.
  path: z
    .string()
    .regex(
      /^(?!\.{0,2}(?:\/|$))[\w!$&'()*+,;=@~.-]+(?:\/(?!\.{0,2}(?:\/|$))[\w!$&'()*+,;=@~.-]+)*$/u,
    ),
  period: z.object({ start: z.string(), end: z.string() }).optional(),
  admission: z.literal([
    "caller-authorized-opaque-payload",
    "verified-sanitized-input",
  ]),
});

/** Refuses bytes that are no JSON object or array; it does not read what they mean. */
const requireJson = (bytes: Uint8Array): void => {
  let value: unknown;
  try {
    value = JSON.parse(
      new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes),
    );
  } catch {
    value = undefined;
  }
  if (!(value instanceof Object)) {
    throw new ConversionError(
      "invalid-payload",
      "bytes",
      "must be a JSON object or array in UTF-8.",
    );
  }
};

/**
 * Converts a native series into a document that references its bytes.
 *
 * It states the checksum and size of the exact bytes, and neither a sampling period nor a value.
 */
export const convertRecording = async (
  recording: Recording,
  context: RecordingContext,
): Promise<ConversionResult> => {
  const { source, importKey, title, bytes, path, ...rest } = parsePayload(
    descriptor,
    recording,
  );
  const [provider, sourceToken] = SOURCES[source];
  requireText("invalid-payload", "title", title);
  requireJson(bytes);
  const covered =
    rest.period &&
    period(
      timestamp(rest.period.start, "period.start"),
      timestamp(rest.period.end, "period.end"),
      "period",
    );
  const id = requireText("invalid-payload", "importKey", importKey);
  const hash = await crypto.subtle.digest("SHA-1", new Uint8Array(bytes));
  const format = "provider-response-json";
  const record = await assembleRecord(context.producer, {
    provider,
    sourceToken,
    scope: requireScope("scope", context.scope),
    nativeId: id,
    recordedAt: context.recordedAt,
    outputs: [
      {
        role: "native-recording",
        format,
        resource: {
          resourceType: "DocumentReference",
          meta: {
            profile: [
              "https://grovealliance.org/fhir/sensor/StructureDefinition/grove-sensor-recording-document",
              "https://grovealliance.org/fhir/providers/StructureDefinition/providers-recording-document",
            ],
          },
          status: "current",
          type: { text: title },
          date: utcInstant(context.recordedAt),
          author: [{ reference: context.producer[SHARED].applicationUrl }],
          content: [
            {
              attachment: {
                contentType: "application/json",
                url: path,
                size: bytes.length,
                hash: btoa(String.fromCodePoint(...new Uint8Array(hash))),
                title,
              },
              format: {
                system:
                  "https://grovealliance.org/fhir/mobile/CodeSystem/grove-payload-format",
                code: format,
              },
            },
          ],
          ...(covered && { context: { period: covered } }),
        },
      },
    ],
  });
  return { id, sourceToken, record, omissions: [] };
};
