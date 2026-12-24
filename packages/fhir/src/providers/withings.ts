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
  requireRecordedAfter,
  requireScope,
  type ConversionContext,
  type ConversionResult,
  type OmissionReason,
  type Reading,
  type Source,
} from "./conversion.js";
import { decimal, scale, type Decimal } from "./decimal.js";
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
const identifier = z.union([z.int().min(0), z.string().regex(/^\d+$/u)]);
const amount = z.number().nullish();

const measureGroups = z.object({
  timezone: z.string(),
  measuregrps: z.array(
    z.object({
      grpid: identifier,
      attrib: z.int(),
      category: z.int(),
      date: epoch,
      modified: epoch.nullish(),
      measures: z.array(
        z.object({ value: z.int(), type: z.int(), unit: z.int() }),
      ),
    }),
  ),
});

const activity = z.object({
  date: z.string(),
  timezone: z.string(),
  modified: epoch.nullish(),
  steps: amount,
  distance: amount,
  calories: amount,
});

const sleepSummary = z.object({
  id: identifier,
  timezone: z.string(),
  startdate: epoch,
  enddate: epoch,
  modified: epoch.nullish(),
  data: z.object({
    deepsleepduration: amount,
    remsleepduration: amount,
    lightsleepduration: amount,
    wakeupduration: amount,
    hr_average: amount,
    rr_average: amount,
  }),
});

export interface MeasureGroup {
  readonly id: string;
  /** Milliseconds since 1970. */
  readonly epoch: number;
  readonly measures: ReadonlyArray<{
    readonly type: number;
    readonly value: number;
    readonly unit: number;
  }>;
  /** The member that disqualifies the group, if any. */
  readonly disqualifiedBy?: string;
}

const tokens = sources.withings.tokens;
const VALUE = "measure.value*10^unit";

/**
 * Types the guide admits without the evidence to convert them: Withings states no unit for the
 * ECG intervals (135 to 138), the guide records no encoding for the atrial fibrillation results
 * (130, 139), and type 196 is a score, not the skin conductance the guide maps it to.
 */
const WITHOUT_EVIDENCE = new Set([130, 135, 136, 137, 138, 139, 196]);

const omissionReason = (type: number): OmissionReason | undefined => {
  if (WITHOUT_EVIDENCE.has(type)) return "missing-required-evidence";
  const [element] = tokens[`getmeas:${type}`] ?? [];
  return element?.measurement === undefined ? "not-admitted" : undefined;
};

/** Converts a measure group whose members are read; the pressure pair is one record. */
export const convertGroup = async (
  { id, epoch: instant, measures, disqualifiedBy }: MeasureGroup,
  zone: Zone,
  context: WithingsContext,
): Promise<ConversionResult[]> => {
  const scope = requireScope("account", context.account);
  const values = new Map(
    measures.map(({ type, value, unit }) => {
      const read = decimal(value);
      // Withings states heights in metres, the measurement in centimetres.
      return [type, read && scale(read, type === 4 ? unit + 2 : unit)] as const;
    }),
  );
  const effective = instantIn(zone, instant);
  const convert = async (
    token: string,
    reason: OmissionReason | undefined,
    reading: Reading,
  ): Promise<ConversionResult> => {
    const source: Source = { provider: "withings", token, id, scope };
    if (disqualifiedBy !== undefined) {
      return omitted(source, disqualifiedBy, "not-admitted");
    }
    return reason === undefined
      ? convertSource(source, context, effective, [reading])
      : omitted(source, reading.path, reason);
  };
  const results: Array<Promise<ConversionResult>> = [];
  if (values.has(9) || values.has(10)) {
    const pair = values.has(9) && values.has(10);
    results.push(
      convert("getmeas:9+10", pair ? undefined : "missing-required-evidence", {
        path: "measure-group",
        components: { diastolic: values.get(9), systolic: values.get(10) },
      }),
    );
  }
  for (const [type, value] of [...values].toSorted(([a], [b]) => a - b)) {
    if (type === 9 || type === 10) continue;
    results.push(
      convert(`getmeas:${type}`, omissionReason(type), {
        path: VALUE,
        value,
      }),
    );
  }
  return Promise.all(results);
};

/**
 * Converts the body of a `getmeas` response, one result for each distinct source token of a group.
 *
 * Only real measures of an unambiguous user convert: a group with another `category` than 1 or
 * with `attrib` 1 is omitted.
 */
export const convertMeasureGroups = async (
  body: unknown,
  context: WithingsContext,
): Promise<ConversionResult[]> => {
  const { timezone, measuregrps } = parsePayload(measureGroups, body);
  const zone = new Zone(timezone, "timezone");
  const results = await Promise.all(
    measuregrps.map(async (group, index) => {
      const types = new Set(group.measures.map(({ type }) => type));
      if (types.size < group.measures.length) {
        throw new ConversionError(
          "invalid-payload",
          `measuregrps[${index}].measures`,
          "must state each type once.",
        );
      }
      requireRecordedAfter(context.recordedAt, group.modified);
      let disqualifiedBy: string | undefined;
      if (group.category !== 1) disqualifiedBy = "category";
      else if (group.attrib === 1) disqualifiedBy = "attrib";
      return convertGroup(
        {
          id: String(group.grpid),
          epoch: group.date * 1000,
          measures: group.measures,
          ...(disqualifiedBy !== undefined && { disqualifiedBy }),
        },
        zone,
        context,
      );
    }),
  );
  return results.flat();
};

/** Converts summary members, each a record of its own under the member's token. */
const convertMembers = async (
  service: "getactivity" | "getsummary",
  id: string,
  context: WithingsContext,
  effective: ReturnType<typeof periodIn>,
  readings: Readonly<Record<string, Reading | undefined>>,
): Promise<ConversionResult[]> => {
  const scope = requireScope("account", context.account);
  return Promise.all(
    Object.entries(readings).flatMap(([member, reading]) =>
      reading === undefined
        ? []
        : [
            convertSource(
              {
                provider: "withings",
                token: `${service}:${member}`,
                id,
                scope,
              },
              context,
              effective,
              [reading],
            ),
          ],
    ),
  );
};

const read = (value: number | null | undefined): Decimal | undefined =>
  typeof value === "number" ? decimal(value) : undefined;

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
  const values = parsePayload(activity, row);
  requireRecordedAfter(context.recordedAt, values.modified);
  const zone = new Zone(values.timezone, "timezone");
  const reading = (path: "calories" | "distance" | "steps") =>
    typeof values[path] === "number"
      ? { path, value: read(values[path]) }
      : undefined;
  return convertMembers(
    "getactivity",
    requireText("invalid-payload", "importKey", context.importKey),
    context,
    periodIn(zone, zone.day(values.date, "date"), true),
    {
      steps: reading("steps"),
      distance: reading("distance"),
      calories: reading("calories"),
    },
  );
};

export interface SleepSummary {
  readonly id: string;
  /** Milliseconds since 1970. */
  readonly start: number;
  readonly end: number;
  readonly data: z.output<typeof sleepSummary>["data"];
}

/** Converts a sleep summary whose members are read. */
export const convertSleep = async (
  { id, start, end, data }: SleepSummary,
  zone: Zone,
  context: WithingsContext,
): Promise<ConversionResult[]> => {
  const stage = (member: keyof typeof data): Reading | undefined => {
    const seconds = data[member];
    return typeof seconds === "number"
      ? {
          path: `data.${member}`,
          seconds,
          fits: seconds >= 0 && seconds * 1000 <= end - start,
        }
      : undefined;
  };
  const average = (member: "hr_average" | "rr_average"): Reading | undefined =>
    typeof data[member] === "number"
      ? { path: `data.${member}`, value: read(data[member]) }
      : undefined;
  return convertMembers(
    "getsummary",
    id,
    context,
    periodIn(zone, [start, end], true),
    {
      deepsleepduration: stage("deepsleepduration"),
      remsleepduration: stage("remsleepduration"),
      lightsleepduration: stage("lightsleepduration"),
      wakeupduration: stage("wakeupduration"),
      hr_average: average("hr_average"),
      rr_average: average("rr_average"),
    },
  );
};

/** Converts one row of a sleep `getsummary` response, one result for each stage or average. */
export const convertSleepSummary = async (
  row: unknown,
  context: WithingsContext,
): Promise<ConversionResult[]> => {
  const values = parsePayload(sleepSummary, row);
  requireRecordedAfter(context.recordedAt, values.modified);
  if (values.enddate <= values.startdate) {
    throw new ConversionError(
      "invalid-payload",
      "enddate",
      "must be after startdate.",
    );
  }
  return convertSleep(
    {
      id: String(values.id),
      start: values.startdate * 1000,
      end: values.enddate * 1000,
      data: values.data,
    },
    new Zone(values.timezone, "timezone"),
    context,
  );
};
