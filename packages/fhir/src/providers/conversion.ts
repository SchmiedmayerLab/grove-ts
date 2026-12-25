//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { z } from "zod";
import { ConversionError, requireText } from "../exchange/error.js";
import {
  requireIdentifier,
  type BusinessIdentifier,
} from "../exchange/identity.js";
import { utcInstant } from "../exchange/instant.js";
import type { Producer } from "../exchange/producer.js";
import {
  assembleRecord,
  type ExchangeRecord,
  type ProviderCode,
  type RecordOutput,
} from "../exchange/record.js";
import {
  measurements,
  sources,
  type OmissionDiagnostic,
} from "./contract.generated.js";
import type {
  Measurement,
  QuantityContract,
  SourceElement,
} from "./contract.js";
import { compare, decimal, jsonNumber, type Decimal } from "./decimal.js";

/** What every conversion needs besides the provider's payload. */
export interface ConversionContext {
  readonly producer: Producer;
  /**
   * When this content was first converted. Persist it, so a retry repeats the record version, and
   * use a later one for changed content.
   */
  readonly recordedAt: Date;
}

export type { OmissionDiagnostic };

export type OmissionReason =
  /** The guide admits the element, but this package does not convert it yet. */
  | "not-yet-implemented"
  /** The guide admits no output for the element, whatever its value. */
  | "not-admitted"
  /** The guide gives no output to the code the source states, such as a goal. */
  | "unsupported-value"
  /** The source record lacks evidence the conversion requires. */
  | "missing-required-evidence"
  /** The measurement does not admit the value, or a JSON number cannot state it. */
  | "invalid-value";

/** The guide's diagnostic for each reason, where nothing more specific applies. */
const DIAGNOSTICS = {
  "not-yet-implemented": "mobile-input.not-yet-convertible",
  "not-admitted": "mobile-input.unsupported-source-type",
  "unsupported-value": "mobile-input.unsupported-source-value",
  "missing-required-evidence": "mobile-input.required-metadata-missing",
  "invalid-value": "mobile-input.value-outside-domain",
} as const satisfies Record<OmissionReason, OmissionDiagnostic>;

/** A source element without an output, and why. */
export interface Omission {
  readonly element: string;
  readonly reason: OmissionReason;
  readonly diagnostic: OmissionDiagnostic;
}

export const omission = (
  element: string,
  reason: OmissionReason,
  diagnostic: OmissionDiagnostic = DIAGNOSTICS[reason],
): Omission => ({ element, reason, diagnostic });

/** The outcome of one source record: a record, the elements it omits, or both. */
export interface ConversionResult {
  /** The provider's identifier of the source record, or the assigned import key. */
  readonly id: string;
  /** The guide's token of the source, such as `getmeas:9+10`, or its service if it states nothing. */
  readonly sourceToken: string;
  readonly record?: ExchangeRecord;
  readonly omissions: readonly Omission[];
}

export interface Source {
  readonly provider: ProviderCode;
  readonly token: string;
  readonly id: string;
  readonly scope: BusinessIdentifier;
  /** Whether the record states that a person entered it by hand. */
  readonly manual?: boolean;
}

export type Effective = Partial<R4.Observation> &
  Pick<R4.Observation, "effectiveDateTime" | "effectivePeriod">;

/** A coded result, with the provider's own code or text beside the shared one. */
interface Result {
  readonly code: string;
  readonly exact?: R4.Coding;
  readonly text?: string;
}

/** A stated value, one for each component of a panel, or `undefined` if it cannot be stated. */
export type Value =
  | Result
  | Decimal
  | Readonly<Record<"diastolic" | "systolic", Decimal | undefined>>
  | undefined;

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

const INTEGER = /^-?\d+$/u;

/**
 * Reads the members the catalog names for a source, by their paths in the payload.
 *
 * An absent or `null` member has no entry. Google writes an `int64` as text.
 */
export const readMembers = (
  { provider, token }: Source,
  payload: unknown,
  convert: (value: number | string, path: string) => Value = decimal,
): Map<string, Value> => {
  const values = new Map<string, Value>();
  for (const { path, measurement } of sources[provider].tokens[token] ?? []) {
    let member: unknown = payload;
    for (const name of path.split(".")) {
      member =
        typeof member === "object" && member !== null
          ? (member as Record<string, unknown>)[name]
          : undefined;
    }
    if (member === null || member === undefined) continue;
    const text = typeof member === "string" && INTEGER.test(member);
    if (typeof member === "number" || text) {
      values.set(path, convert(member as number | string, path));
    } else if (measurement === undefined) values.set(path, undefined);
    else
      throw new ConversionError("invalid-payload", path, "must be a number.");
  }
  return values;
};

/** Refuses a conversion instant before the provider's own last change of the content. */
export const requireRecordedAfter = (
  recordedAt: Date,
  modified: number | null | undefined,
): void => {
  utcInstant(recordedAt);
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
  { unit, minimum, maximum }: QuantityContract,
): R4.Quantity | undefined => {
  const number = value && jsonNumber(value);
  if (
    number === undefined ||
    (minimum !== undefined && number < minimum) ||
    (maximum !== undefined && number > maximum)
  ) {
    return undefined;
  }
  return { value: number, ...unit };
};

/** The value elements of an Observation, or `undefined` for a value the measurement refuses. */
const result = (
  value: Value,
  measurement: Measurement,
):
  | Pick<R4.Observation, "component" | "valueCodeableConcept" | "valueQuantity">
  | undefined => {
  if (value === undefined) return undefined;
  if ("code" in value) {
    const { code, exact, text } = value;
    if (!measurement.result?.codes.includes(code)) return undefined;
    const shared = { system: measurement.result.system, code };
    return {
      valueCodeableConcept: {
        coding: exact ? [shared, exact] : [shared],
        ...(text !== undefined && { text }),
      },
    };
  }
  if ("coefficient" in value) {
    const valueQuantity =
      measurement.quantity && quantity(value, measurement.quantity);
    return valueQuantity && { valueQuantity };
  }
  const { components = [] } = measurement;
  const component = components.flatMap(({ id, code, quantity: contract }) => {
    const valueQuantity = quantity(value[id], contract);
    return valueQuantity ? [{ code: { coding: [code] }, valueQuantity }] : [];
  });
  return component.length === components.length ? { component } : undefined;
};

const observation = (
  { provider }: Source,
  { method: chosen, role }: SourceElement,
  id: string,
  measurement: Measurement,
  effective: Effective,
  value: Value,
): RecordOutput | undefined => {
  const stated = result(value, measurement);
  if (stated === undefined) return undefined;
  const method = measurement.method ?? chosen;
  return {
    role: role ?? id,
    resource: {
      resourceType: "Observation",
      meta: { profile: [measurement.profile, sources[provider].profile] },
      status: "final",
      ...(measurement.category && {
        category: [{ coding: [measurement.category] }],
      }),
      code: { coding: [...measurement.codes] },
      ...effective,
      ...stated,
      ...(method && { method: { coding: [method] } }),
    },
  };
};

/** Whether the measurement admits the exact value, whether or not a JSON number can state it. */
const admits = (
  { minimum, maximum }: QuantityContract,
  value: Decimal | undefined,
): boolean =>
  value !== undefined &&
  (minimum === undefined || compare(value, minimum) >= 0) &&
  (maximum === undefined || compare(value, maximum) <= 0);

/** The code for a refused number. The guide has none of its own for one that JSON cannot state. */
const invalidity = (
  value: Exclude<Value, Result>,
  { components = [], quantity: contract }: Measurement,
): OmissionDiagnostic => {
  const admitted =
    value === undefined || "coefficient" in value
      ? contract !== undefined && admits(contract, value)
      : components.every(({ id, quantity: part }) => admits(part, value[id]));
  return admitted
    ? "mobile-input.unclassified"
    : "mobile-input.value-outside-domain";
};

/** The result of a source the conversion refuses as a whole. */
export const omitted = (
  { id, token }: Source,
  element: string,
  reason: OmissionReason,
  diagnostic?: OmissionDiagnostic,
): ConversionResult => ({
  id,
  sourceToken: token,
  omissions: [omission(element, reason, diagnostic)],
});

/**
 * Converts the values of one source record, by their paths in the catalog.
 *
 * A record is complete or absent: one invalid value leaves the whole record out. A source without
 * any value reports its element, or its token if it has several, as missing.
 */
export const convertSource = async (
  source: Source,
  { producer, recordedAt }: ConversionContext,
  effective: Effective,
  values: ReadonlyMap<string, Value>,
  others: readonly Omission[] = [],
): Promise<ConversionResult> => {
  const { id, manual, provider, scope, token } = source;
  const elements = sources[provider].tokens[token] ?? [];
  const outputs: RecordOutput[] = [];
  const omissions = [...others];
  let complete = true;
  for (const element of elements) {
    const { path, measurement } = element;
    if (!values.has(path)) continue;
    const contract = measurement && measurements[measurement];
    if (!contract) {
      const { omission: reason = "not-admitted", diagnostic } = element;
      omissions.push(omission(path, reason, diagnostic));
      continue;
    }
    const output = observation(
      source,
      element,
      measurement,
      contract,
      effective,
      values.get(path),
    );
    if (output) outputs.push(output);
    else {
      complete = false;
      const value = values.get(path);
      const coded = value !== undefined && "code" in value;
      omissions.push(
        coded
          ? omission(path, "unsupported-value")
          : omission(path, "invalid-value", invalidity(value, contract)),
      );
    }
  }
  if (outputs.length === 0 && omissions.length === 0) {
    omissions.push(
      omission(
        elements.length === 1 ? (elements[0]?.path ?? token) : token,
        "missing-required-evidence",
      ),
    );
  }
  if (outputs.length === 0 || !complete) {
    return { id, sourceToken: token, omissions };
  }
  const record = await assembleRecord(producer, {
    provider,
    sourceToken: token,
    scope,
    nativeId: id,
    manual,
    recordedAt,
    outputs,
  });
  return { id, sourceToken: token, record, omissions };
};

/**
 * Converts a workout with the provider's type of its activity.
 *
 * A type the guide does not list keeps its text beside the shared activity `other`. The
 * activity is never read from a text.
 */
export const convertActivityType = async (
  source: Source,
  context: ConversionContext,
  effective: Effective,
  type: string | null | undefined,
): Promise<ConversionResult> => {
  const [element] = sources[source.provider].tokens[source.token] ?? [];
  if (!element?.activity) throw new Error(`${source.token} is no workout.`);
  const { path, system, types } = element.activity;
  if (!type?.trim()) return omitted(source, path, "missing-required-evidence");
  const code = Object.hasOwn(types, type) ? types[type] : undefined;
  if (code === null) return omitted(source, path, "unsupported-value");
  const value: Result =
    code === undefined
      ? { code: "other", text: requireText("invalid-payload", path, type) }
      : { code, exact: { system, code: type } };
  return convertSource(
    source,
    context,
    effective,
    new Map([[element.path, value]]),
  );
};

/** The key space of a provider's records, under the name of the member that states it. */
export const requireScope = (
  name: "account" | "documentKeySpace",
  scope: BusinessIdentifier,
): BusinessIdentifier => {
  if (!(scope instanceof Object)) {
    throw new ConversionError("invalid-configuration", name, "is required.");
  }
  return requireIdentifier(name, scope);
};
