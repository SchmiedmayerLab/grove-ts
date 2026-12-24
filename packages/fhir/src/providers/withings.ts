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
  convertSource,
  omitted,
  parsePayload,
  readMembers,
  requireRecordedAfter,
  requireScope,
  type ConversionContext,
  type ConversionResult,
  type Effective,
  type OmissionReason,
  type Source,
  type Value,
} from "./conversion.js";
import { decimal, duration, scale, type Decimal } from "./decimal.js";
import { instantIn, periodIn, Zone } from "./zone.js";

export type {
  ConversionResult,
  Omission,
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

const measureGroup = z.object({
  grpid: identifier,
  attrib: z.int(),
  category: z.int(),
  date: epoch,
  modified: epoch.nullish(),
  measures: z.array(z.object({ value: z.int(), type: z.int(), unit: z.int() })),
});
const activity = z.object({
  date: z.string(),
  timezone: z.string(),
  modified: epoch.nullish(),
});
const sleepSummary = z.object({
  id: identifier,
  timezone: z.string(),
  startdate: epoch,
  enddate: epoch,
  modified: epoch.nullish(),
});

const { tokens } = sources.withings;
const VALUE = "measure.value*10^unit";

/**
 * Types the guide admits without the evidence to convert them: Withings states no unit for the
 * ECG intervals (135 to 138), the guide records no encoding for the atrial fibrillation results
 * (130, 139), and type 196 is a score, not the skin conductance the guide maps it to.
 */
const WITHOUT_EVIDENCE = new Set([130, 135, 136, 137, 138, 139, 196]);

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
  const values = new Map<number, Decimal | undefined>();
  const repeated = new Set<number>();
  for (const { type, value, unit } of measures) {
    if (values.has(type)) repeated.add(type);
    const read = decimal(value);
    // Withings states heights in metres, the measurement in centimetres.
    values.set(type, read && scale(read, type === 4 ? unit + 2 : unit));
  }
  const convert = async (
    token: string,
    path: string,
    value: Value,
    reason: OmissionReason | undefined,
  ): Promise<ConversionResult> => {
    const record = source(token, grpid, context);
    if (category !== 1) return omitted(record, "category", "not-admitted");
    if (attrib === 1) return omitted(record, "attrib", "not-admitted");
    return reason === undefined
      ? convertSource(record, context, effective, new Map([[path, value]]))
      : omitted(record, path, reason);
  };
  if (values.size === 0) {
    return [
      omitted(
        source("getmeas", grpid, context),
        "measures",
        "missing-required-evidence",
      ),
    ];
  }
  const results: Array<Promise<ConversionResult>> = [];
  if (values.has(9) || values.has(10)) {
    const pair =
      values.has(9) && values.has(10) && !repeated.has(9) && !repeated.has(10);
    results.push(
      convert(
        "getmeas:9+10",
        "measure-group",
        { diastolic: values.get(9), systolic: values.get(10) },
        pair ? undefined : "missing-required-evidence",
      ),
    );
  }
  for (const [type, value] of [...values].toSorted(([a], [b]) => a - b)) {
    if (type === 9 || type === 10) continue;
    const token = `getmeas:${type}`;
    const [element = { omission: "not-admitted" as const }] =
      tokens[token] ?? [];
    results.push(
      convert(
        token,
        VALUE,
        value,
        WITHOUT_EVIDENCE.has(type) || (!element.omission && repeated.has(type))
          ? "missing-required-evidence"
          : element.omission,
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

/** Converts one row of a sleep `getsummary` response, one result for each stage or average. */
export const convertSleepSummary = async (
  row: unknown,
  context: WithingsContext,
): Promise<ConversionResult[]> => {
  const { id, timezone, startdate, enddate, modified } = parsePayload(
    sleepSummary,
    row,
  );
  requireRecordedAfter(context.recordedAt, modified);
  if (enddate <= startdate) {
    throw new ConversionError(
      "invalid-payload",
      "enddate",
      "must be after startdate.",
    );
  }
  const session = [startdate * 1000, enddate * 1000] as const;
  return convertRow(
    "getsummary",
    id,
    row,
    context,
    periodIn(new Zone(timezone, "timezone"), session, true),
    (value, path) =>
      path.endsWith("duration")
        ? duration(Number(value), 60, Number(value) <= enddate - startdate)
        : decimal(value),
  );
};
