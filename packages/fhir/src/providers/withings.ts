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
import { sources } from "./contract.generated.js";
import {
  convertActivityType,
  convertSource,
  omitted,
  parsePayload,
  readMembers,
  requireRecordedAfter,
  requireScope,
  type ConversionContext,
  type ConversionResult,
  type Effective,
  type OmissionDiagnostic,
  type OmissionReason,
  type Source,
  type Value,
} from "./conversion.js";
import { decimal, duration, scale, type Decimal } from "./decimal.js";
import { instantIn, periodIn, Zone } from "./zone.js";

export type {
  ConversionResult,
  Omission,
  OmissionDiagnostic,
  OmissionReason,
} from "./conversion.js";

export interface WithingsContext extends ConversionContext {
  /** The deployment's pseudonym of the Withings account, in which record identifiers are unique. */
  readonly account: BusinessIdentifier;
}

/** Epoch seconds up to the end of the year 9999. */
const epoch = z.int().min(0).max(253_402_300_799);
/** An identifier; `JSON.parse` corrupts a number beyond the safe integers. */
const identifier = z
  .union([z.int().min(0), z.string().regex(/^(?:0|[1-9]\d*)$/u)])
  .transform(String);

const measure = z.object({ value: z.int(), type: z.int(), unit: z.int() });
const measureGroup = z.object({
  grpid: identifier,
  attrib: z.int(),
  category: z.int(),
  date: epoch,
  modified: epoch.nullish(),
  measures: z.array(measure),
});
const activity = z.object({
  date: z.string(),
  timezone: z.string(),
  modified: epoch.nullish(),
});
const session = z.object({
  id: identifier,
  timezone: z.string(),
  startdate: epoch,
  enddate: epoch,
  modified: epoch.nullish(),
});

const workout = session.extend({
  attrib: z.int().nullish(),
  category: z.int().nullish(),
});

const { tokens } = sources.withings;
const VALUE = "measure.value*10^unit";

/** The ECG intervals, which the guide admits although Withings states no unit for them. */
const WITHOUT_EVIDENCE = new Set([135, 136, 137, 138]);
/** The values of `attrib` for a record a person entered by hand. */
const MANUAL = new Set<number | null | undefined>([2, 4]);
/** The ECG classification, whose value is a code. */
const CLASSIFICATION = 130;

const scaled = (
  stated: z.output<typeof measure> | undefined,
): Decimal | undefined => {
  const read = stated && decimal(stated.value);
  // Withings states heights in metres, the measurement in centimetres.
  return read && scale(read, stated.type === 4 ? stated.unit + 2 : stated.unit);
};

const source = (
  token: string,
  id: string,
  { account }: WithingsContext,
): Source => ({
  provider: "withings",
  token,
  id,
  scope: requireScope("account", account),
});

/**
 * Converts one element of `measuregrps` in a `getmeas` response, one result for each source token.
 *
 * `timezone` is that of the response body. The pressure pair is one record. A type the group
 * states twice is omitted, because nothing tells which value counts. So is a group that is no real
 * measure (`category` other than 1) or may belong to another user (`attrib` 1).
 */
export const convertMeasureGroup = async (
  group: unknown,
  timezone: string,
  context: WithingsContext,
): Promise<ConversionResult[]> => {
  const { grpid, attrib, category, date, modified, measures } = parsePayload(
    measureGroup,
    group,
  );
  requireRecordedAfter(context.recordedAt, modified);
  const effective = instantIn(new Zone(timezone, "timezone"), date * 1000);
  const values = new Map(measures.map((stated) => [stated.type, stated]));
  const repeated = new Set(
    measures
      .filter((stated) => values.get(stated.type) !== stated)
      .map(({ type }) => type),
  );
  const convert = async (
    token: string,
    path: string,
    value: Value,
    reason?: OmissionReason,
    diagnostic?: OmissionDiagnostic,
  ): Promise<ConversionResult> => {
    const record = {
      ...source(token, grpid, context),
      manual: MANUAL.has(attrib),
    };
    if (category !== 1) return omitted(record, "category", "unsupported-value");
    if (attrib === 1) return omitted(record, "attrib", "unsupported-value");
    return reason === undefined
      ? convertSource(record, context, effective, new Map([[path, value]]))
      : omitted(record, path, reason, diagnostic);
  };
  if (values.size === 0) {
    const reason = "missing-required-evidence";
    return [await convert("getmeas", "measures", undefined, reason)];
  }
  const results: Array<Promise<ConversionResult>> = [];
  if (values.has(9) || values.has(10)) {
    const pair =
      values.has(9) && values.has(10) && !repeated.has(9) && !repeated.has(10);
    results.push(
      convert(
        "getmeas:9+10",
        "measure-group",
        { diastolic: scaled(values.get(9)), systolic: scaled(values.get(10)) },
        pair ? undefined : "missing-required-evidence",
        "mobile-input.required-component-missing",
      ),
    );
  }
  for (const [type, stated] of [...values].toSorted(([a], [b]) => a - b)) {
    if (type === 9 || type === 10) continue;
    const token = `getmeas:${type}`;
    const [element = { path: VALUE, omission: "not-admitted" as const }] =
      tokens[token] ?? [];
    results.push(
      convert(
        token,
        element.path,
        type === CLASSIFICATION
          ? { code: String(stated.value) }
          : scaled(stated),
        WITHOUT_EVIDENCE.has(type) || (!element.omission && repeated.has(type))
          ? "missing-required-evidence"
          : element.omission,
        element.diagnostic,
      ),
    );
  }
  return Promise.all(results);
};

/** Converts the members of a row, each a record of its own under the member's token. */
const convertRow = async (
  service: "getactivity" | "getsummary",
  id: string,
  row: unknown,
  context: WithingsContext,
  effective: Effective,
  convert?: (value: number | string, path: string) => Value,
): Promise<ConversionResult[]> => {
  const stated = Object.keys(tokens)
    .filter((token) => token.startsWith(`${service}:`))
    .map((token) => {
      const record = source(token, id, context);
      return [record, readMembers(record, row, convert)] as const;
    })
    .filter(([, values]) => values.size > 0);
  return stated.length === 0
    ? [
        omitted(
          source(service, id, context),
          service,
          "missing-required-evidence",
        ),
      ]
    : Promise.all(
        stated.map(async ([record, values]) =>
          convertSource(record, context, effective, values),
        ),
      );
};

/**
 * Converts one row of a `getactivity` response over its civil day, one result for each total.
 *
 * Withings gives the row no identifier, and a day can have several rows. `importKey` is the opaque
 * key the application assigned to this row and keeps for its later versions.
 */
export const convertActivity = async (
  row: unknown,
  context: WithingsContext & { readonly importKey: string },
): Promise<ConversionResult[]> => {
  const { date, timezone, modified } = parsePayload(activity, row);
  requireRecordedAfter(context.recordedAt, modified);
  const zone = new Zone(timezone, "timezone");
  return convertRow(
    "getactivity",
    requireText("invalid-payload", "importKey", context.importKey),
    row,
    context,
    periodIn(zone, zone.day(date, "date"), true),
  );
};

/** The period of a row in its own time zone. */
const periodOf = (
  { timezone, startdate, enddate, modified }: z.output<typeof session>,
  { recordedAt }: WithingsContext,
): Effective => {
  requireRecordedAfter(recordedAt, modified);
  if (enddate <= startdate) {
    throw new ConversionError(
      "invalid-payload",
      "enddate",
      "must be after startdate.",
    );
  }
  const bounds = [startdate * 1000, enddate * 1000] as const;
  return periodIn(new Zone(timezone, "timezone"), bounds, true);
};

/** Converts one row of a sleep `getsummary` response, one result for each stage or average. */
export const convertSleepSummary = async (
  row: unknown,
  context: WithingsContext,
): Promise<ConversionResult[]> => {
  const values = parsePayload(session, row);
  const seconds = values.enddate - values.startdate;
  const effective = periodOf(values, context);
  return convertRow(
    "getsummary",
    values.id,
    row,
    context,
    effective,
    (value, path) =>
      path.endsWith("duration")
        ? duration(Number(value), 60, Number(value) <= seconds)
        : decimal(value),
  );
};

/**
 * Converts one row of a `getworkouts` response with its activity into one result.
 *
 * A workout that may belong to another user (`attrib` 1) is omitted.
 */
export const convertWorkout = async (
  row: unknown,
  context: WithingsContext,
): Promise<ConversionResult> => {
  const values = parsePayload(workout, row);
  const { attrib, category } = values;
  const effective = periodOf(values, context);
  const record = {
    ...source("getworkouts:interval", values.id, context),
    manual: MANUAL.has(attrib),
  };
  return attrib === 1
    ? omitted(record, "attrib", "unsupported-value")
    : convertActivityType(record, context, effective, category?.toString());
};
