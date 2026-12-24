//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { z } from "zod";
import { ConversionError } from "../exchange/error.js";
import {
  requireIdentifier,
  type BusinessIdentifier,
} from "../exchange/identity.js";
import type { Producer } from "../exchange/producer.js";
import {
  assembleRecord,
  type ExchangeRecord,
  type ProviderCode,
  type RecordOutput,
} from "../exchange/record.js";
import { measurements, sources } from "./contract.generated.js";
import type { Measurement, QuantityContract } from "./contract.js";
import { duration, jsonNumber, type Decimal } from "./decimal.js";

/** What every conversion needs besides the provider's payload. */
export interface ConversionContext {
  readonly producer: Producer;
  /**
   * When this content was first converted. Persist it, so a retry repeats the record version, and
   * use a later one for changed content.
   */
  readonly recordedAt: Date;
}

export type OmissionReason =
  /** The guide admits the element, but this package does not convert it yet. */
  | "not-yet-implemented"
  /** The guide admits no output for the element. */
  | "not-admitted"
  /** The source record lacks evidence the conversion requires. */
  | "missing-required-evidence"
  /** The value is outside the measurement's domain, or a JSON number cannot state it. */
  | "invalid-value";

/** A source element without an output, and why. */
export interface Omission {
  readonly element: string;
  readonly reason: OmissionReason;
}

/** The outcome of one source record: a record, the elements it omits, or both. */
export interface ConversionResult {
  /** The provider's identifier of the source record, or the assigned import key. */
  readonly id: string;
  /** The guide's token of the source, such as `getmeas:9+10`. */
  readonly sourceToken: string;
  readonly record?: ExchangeRecord;
  readonly omissions: readonly Omission[];
}

export interface Source {
  readonly provider: ProviderCode;
  readonly token: string;
  readonly id: string;
  readonly scope: BusinessIdentifier;
}

export type Effective = Partial<R4.Observation> &
  Pick<R4.Observation, "effectiveDateTime" | "effectivePeriod">;

/** One element of the source with its value; `undefined` is a value that cannot be stated. */
export type Reading = { readonly path: string } & (
  | { readonly value: Decimal | undefined }
  /** A duration of whole seconds, and whether it fits in its session. */
  | { readonly seconds: number; readonly fits: boolean }
  | { readonly components: Readonly<Record<string, Decimal | undefined>> }
);

/** Parses a payload; a mismatch names the member and never its value. */
export const parsePayload = <Schema extends z.ZodType>(
  schema: Schema,
  payload: unknown,
): z.output<Schema> => {
  const result = schema.safeParse(payload);
  if (result.success) return result.data;
  const [issue] = result.error.issues;
  const path = (issue?.path ?? [])
    .map((part) =>
      typeof part === "number" ? `[${part}]` : `.${String(part)}`,
    )
    .join("")
    .replace(/^\./u, "");
  throw new ConversionError(
    "invalid-payload",
    path || "payload",
    issue?.code === "invalid_type"
      ? `must be of type ${issue.expected}.`
      : "has an unexpected form.",
  );
};

/** Refuses a conversion instant before the provider's own last change of the content. */
export const requireRecordedAfter = (
  recordedAt: Date,
  modified: number | null | undefined,
): void => {
  if (typeof modified === "number" && recordedAt.getTime() < modified * 1000) {
    throw new ConversionError(
      "invalid-payload",
      "recordedAt",
      "must not precede the provider's last change of the record.",
    );
  }
};

const quantity = (
  value: Decimal | undefined,
  { unit, minimum, maximum, integer }: QuantityContract,
): R4.Quantity | undefined => {
  const number = value && jsonNumber(value);
  if (
    number === undefined ||
    (minimum !== undefined && number < minimum) ||
    (maximum !== undefined && number > maximum) ||
    (integer === true && !Number.isInteger(number))
  ) {
    return undefined;
  }
  return { value: number, ...unit };
};

const SECONDS: Readonly<Record<string, number>> = { min: 60, h: 3600 };

/** The value elements of an Observation, or `undefined` for a value the measurement refuses. */
const result = (
  reading: Reading,
  measurement: Measurement,
): Pick<R4.Observation, "component" | "valueQuantity"> | undefined => {
  if ("components" in reading) {
    const component = (measurement.components ?? []).flatMap(
      ({ id, code, quantity: contract }) => {
        const valueQuantity = quantity(reading.components[id], contract);
        return valueQuantity
          ? [{ code: { coding: [code] }, valueQuantity }]
          : [];
      },
    );
    return component.length === measurement.components?.length
      ? { component }
      : undefined;
  }
  const contract = measurement.quantity;
  if (contract === undefined) return undefined;
  let value: Decimal | undefined;
  if ("value" in reading) value = reading.value;
  else if (reading.fits && Number.isSafeInteger(reading.seconds)) {
    const divisor = SECONDS[contract.unit.code];
    value = divisor === undefined ? value : duration(reading.seconds, divisor);
  }
  const valueQuantity = quantity(value, contract);
  return valueQuantity && { valueQuantity };
};

const observation = (
  reading: Reading,
  { provider, token }: Source,
  effective: Effective,
): RecordOutput | undefined => {
  const element = sources[provider].tokens[token]?.find(
    ({ path }) => path === reading.path,
  );
  const id = element?.measurement;
  const measurement = id === undefined ? undefined : measurements[id];
  if (!element || id === undefined || !measurement) {
    throw new Error(
      `The guide has no measurement for ${token} ${reading.path}.`,
    );
  }
  const value = result(reading, measurement);
  if (value === undefined) return undefined;
  const method =
    measurement.method ?? (element.method && { code: element.method });
  return {
    role: element.role ?? id,
    resource: {
      resourceType: "Observation",
      meta: { profile: [measurement.profile, sources[provider].profile] },
      status: "final",
      ...(measurement.category && {
        category: [{ coding: [measurement.category] }],
      }),
      code: { coding: [...measurement.codes] },
      ...effective,
      ...value,
      ...(method && {
        method: {
          coding: [
            {
              ...method,
              system:
                "https://grovealliance.org/fhir/mobile/CodeSystem/grove-aggregation-method",
            },
          ],
        },
      }),
    },
  };
};

/** The result of a source the conversion refuses as a whole. */
export const omitted = (
  { id, token }: Source,
  element: string,
  reason: OmissionReason,
): ConversionResult => ({
  id,
  sourceToken: token,
  omissions: [{ element, reason }],
});

/**
 * Converts the readings of one source record.
 *
 * A record is complete or absent: one invalid value leaves the whole record out. A source without
 * any reading reports its element, or its token if it has several, as missing.
 */
export const convertSource = async (
  source: Source,
  { producer, recordedAt }: ConversionContext,
  effective: Effective,
  readings: readonly Reading[],
  omissions: readonly Omission[] = [],
): Promise<ConversionResult> => {
  const { id, provider, scope, token } = source;
  const outputs: RecordOutput[] = [];
  const all = [...omissions];
  for (const reading of readings) {
    const output = observation(reading, source, effective);
    if (output) outputs.push(output);
    else all.push({ element: reading.path, reason: "invalid-value" });
  }
  if (readings.length === 0) {
    const elements = sources[provider].tokens[token] ?? [];
    all.push({
      element: elements.length === 1 ? (elements[0]?.path ?? token) : token,
      reason: "missing-required-evidence",
    });
  }
  if (outputs.length === 0 || outputs.length < readings.length) {
    return { id, sourceToken: token, omissions: all };
  }
  const record = await assembleRecord(producer, {
    provider,
    sourceToken: token,
    scope,
    nativeId: id,
    recordedAt,
    outputs,
  });
  return { id, sourceToken: token, record, omissions: all };
};

/** The key space of a provider's records, under the name of the member that states it. */
export const requireScope = (
  name: "account" | "documentKeySpace" | "scope",
  scope: BusinessIdentifier,
): BusinessIdentifier => {
  if (!(scope instanceof Object)) {
    throw new ConversionError("invalid-configuration", name, "is required.");
  }
  return requireIdentifier(name, scope);
};
