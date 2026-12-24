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
import { measurements, sources } from "./contract.generated.js";
import {
  convertSource,
  omitted,
  parsePayload,
  requireScope,
  type ConversionContext,
  type ConversionResult,
  type Effective,
  type Omission,
  type Reading,
  type Source,
} from "./conversion.js";
import { decimal, roundToDouble, scale, type Decimal } from "./decimal.js";
import { fits, period, timestampAt, type Timestamp } from "./timestamp.js";
import { periodIn, Zone } from "./zone.js";

export type {
  ConversionResult,
  Omission,
  OmissionReason,
} from "./conversion.js";

export interface GoogleHealthContext extends ConversionContext {
  /** The deployment's pseudonym of the Google account, in which record identifiers are unique. */
  readonly account: BusinessIdentifier;
  /**
   * The participant's IANA time zone, for the daily types. Google states none for a day, and
   * neither an offset nor the server's zone is evidence of it.
   */
  readonly timeZone?: string;
  /** The key the application assigned to a data point without a `name`, and keeps for it. */
  readonly importKey?: string;
}

const { tokens } = sources["google-health-api"];

/** An `int64` member is JSON text, a `double` a number. */
const amount = z.union([z.number(), z.string().regex(/^-?\d+$/u)]).nullish();

const sample = z.object({
  sampleTime: z.object({ physicalTime: z.string(), utcOffset: z.string() }),
});
const interval = z.object({
  interval: z.object({
    startTime: z.string(),
    startUtcOffset: z.string(),
    endTime: z.string(),
    endUtcOffset: z.string(),
  }),
});
const daily = z.object({
  date: z.object({
    year: z.int().min(1).max(9999),
    month: z.int().min(1).max(12),
    day: z.int().min(1).max(31),
  }),
});
const sleep = z.object({
  summary: z
    .object({
      minutesAsleep: amount,
      stagesSummary: z
        .array(z.object({ type: z.string(), minutes: amount }))
        .nullish(),
    })
    .nullish(),
});

/** The powers of ten from the API's units to the measurement's. */
const POWERS: Readonly<Record<string, number>> = {
  "distance.millimeters": -3,
  "height.heightMillimeters": -1,
  "weight.weightGrams": -3,
};

const read = (path: string, value: number | string): Decimal | undefined => {
  const exact = decimal(value);
  const scaled = exact && scale(exact, POWERS[path] ?? 0);
  // The weight is the one member that is a double and scaled.
  return scaled && path === "weight.weightGrams"
    ? roundToDouble(scaled)
    : scaled;
};

const payload = <Schema extends z.ZodType>(
  member: string,
  schema: Schema,
  data: unknown,
): z.output<Schema> =>
  parsePayload(z.object({ [member]: schema }), { [member]: data })[
    member
  ] as z.output<Schema>;

const bounds = (
  member: string,
  data: unknown,
): readonly [start: Timestamp, end: Timestamp] => {
  const { startTime, startUtcOffset, endTime, endUtcOffset } = payload(
    member,
    interval,
    data,
  ).interval;
  const path = `${member}.interval`;
  return [
    timestampAt(
      startTime,
      startUtcOffset,
      `${path}.startTime`,
      `${path}.startUtcOffset`,
    ),
    timestampAt(
      endTime,
      endUtcOffset,
      `${path}.endTime`,
      `${path}.endUtcOffset`,
    ),
  ];
};

const effectiveOf = (
  member: string,
  data: unknown,
  temporal: string | undefined,
  timeZone: string | undefined,
): Effective => {
  if (member.startsWith("daily")) {
    const { year, month, day } = payload(member, daily, data).date;
    const date = [
      String(year).padStart(4, "0"),
      String(month).padStart(2, "0"),
      String(day).padStart(2, "0"),
    ].join("-");
    const zone = new Zone(
      requireText("invalid-payload", "timeZone", timeZone),
      "timeZone",
    );
    return periodIn(zone, zone.day(date, `${member}.date`), false);
  }
  if (temporal === "Period") {
    const [start, end] = bounds(member, data);
    return { effectivePeriod: period(start, end, `${member}.interval`) };
  }
  const { physicalTime, utcOffset } = payload(member, sample, data).sampleTime;
  const path = `${member}.sampleTime`;
  const { text } = timestampAt(
    physicalTime,
    utcOffset,
    `${path}.physicalTime`,
    `${path}.utcOffset`,
  );
  return { effectiveDateTime: text };
};

const convertSleep = async (
  source: Source,
  data: unknown,
  context: GoogleHealthContext,
): Promise<ConversionResult> => {
  const [start, end] = bounds("sleep", data);
  const { summary } = payload("sleep", sleep, data);
  const stages = summary?.stagesSummary ?? [];
  if (new Set(stages.map(({ type }) => type)).size < stages.length) {
    throw new ConversionError(
      "invalid-payload",
      "sleep.summary.stagesSummary",
      "must state each type once.",
    );
  }
  const stated = new Map<string, number | string>();
  const state = (path: string, minutes: number | string | null | undefined) => {
    if (minutes !== null && minutes !== undefined) stated.set(path, minutes);
  };
  state("sleep.summary.minutesAsleep", summary?.minutesAsleep);
  for (const { type, minutes } of stages) {
    state(`sleep.summary.stagesSummary[type=${type}].minutes`, minutes);
  }
  const admitted = (tokens.sleep ?? []).map(({ path }) => path);
  const readings = admitted.flatMap((path): Reading[] => {
    const minutes = stated.get(path);
    const seconds = Number(minutes) * 60;
    return stated.has(path)
      ? [{ path, seconds, fits: fits(seconds, start, end) }]
      : [];
  });
  const omissions = [...stated.keys()]
    .filter((path) => !admitted.includes(path))
    .map((element): Omission => ({ element, reason: "not-admitted" }));
  return convertSource(
    source,
    context,
    { effectivePeriod: period(start, end, "sleep.interval") },
    readings,
    omissions,
  );
};

const NAME = /^users\/[^/]+\/dataTypes\/([^/]+)\/dataPoints\/([^/]+)$/u;

/** The last segment of `name`, or the import key of a data point without one. */
const nativeId = (
  name: string | null | undefined,
  token: string,
  importKey: string | undefined,
): string => {
  if (!name) return requireText("invalid-payload", "importKey", importKey);
  const [, type, id] = NAME.exec(name) ?? [];
  if (type !== token || id === undefined) {
    throw new ConversionError(
      "invalid-payload",
      "name",
      "must name a data point of the type it carries.",
    );
  }
  return id;
};

/**
 * Converts one data point of the Google Health API, as `dataPoints.list` returns it.
 *
 * The member that holds the data, such as `weight`, selects the conversion.
 */
export const convertDataPoint = async (
  point: unknown,
  context: GoogleHealthContext,
): Promise<ConversionResult> => {
  const { name, ...members } = parsePayload(
    z.looseObject({ name: z.string().nullish() }),
    point,
  );
  const [member, ...others] = Object.keys(members).filter(
    (key) => key !== "dataSource",
  );
  if (member === undefined || others.length > 0) {
    throw new ConversionError(
      "invalid-payload",
      "payload",
      "must carry the data of one type.",
    );
  }
  const token = member.replace(
    /[A-Z]/gu,
    (letter) => `-${letter.toLowerCase()}`,
  );
  const data = members[member];
  const source: Source = {
    provider: "google-health-api",
    token,
    id: nativeId(name, token, context.importKey),
    scope: requireScope("account", context.account),
  };
  if (member === "exercise") {
    return omitted(source, "exercise", "not-yet-implemented");
  }
  if (member === "sleep") return convertSleep(source, data, context);
  const elements = (tokens[token] ?? []).filter(
    ({ measurement }) => measurement !== undefined,
  );
  const [first] = elements;
  if (first?.measurement === undefined) {
    return omitted(source, member, "not-admitted");
  }
  if (member === "bloodGlucose") {
    const { specimen } = payload(
      member,
      z.object({ specimen: z.string().nullish() }),
      data,
    );
    if (specimen && specimen !== "SPECIMEN_UNSPECIFIED") {
      return omitted(source, "bloodGlucose.specimen", "not-admitted");
    }
  }
  const effective = effectiveOf(
    member,
    data,
    measurements[first.measurement]?.effective,
    context.timeZone,
  );
  const values = payload(
    member,
    z.object(
      Object.fromEntries(
        elements.map(({ path }) => [path.slice(member.length + 1), amount]),
      ),
    ),
    data,
  );
  const readings = elements.flatMap(({ path }): Reading[] => {
    const value = values[path.slice(member.length + 1)];
    return value === null || value === undefined
      ? []
      : [{ path, value: read(path, value) }];
  });
  return convertSource(source, context, effective, readings);
};
