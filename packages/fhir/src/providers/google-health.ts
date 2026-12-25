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
  convertActivityType,
  convertSource,
  omission,
  omitted,
  parsePayload,
  readMembers,
  requireScope,
  type ConversionContext,
  type ConversionResult,
  type Effective,
  type Omission,
  type Source,
} from "./conversion.js";
import {
  decimal,
  duration,
  nearestDouble,
  scale,
  type Decimal,
} from "./decimal.js";
import { fits, period, timestampAt, type Timestamp } from "./timestamp.js";
import { periodIn, Zone } from "./zone.js";

export type {
  ConversionResult,
  Omission,
  OmissionDiagnostic,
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

/** The source rows by token; a map, because a payload names the token. */
const tokens = new Map(Object.entries(sources["google-health-api"].tokens));

const dataPoint = z.looseObject({
  name: z.string().nullish(),
  dataSource: z.object({ recordingMethod: z.string().nullish() }).nullish(),
});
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
const minutes = z.union([z.int(), z.string().regex(/^\d+$/u)]).nullish();
const sleep = z.object({
  summary: z
    .object({
      minutesAsleep: minutes,
      stagesSummary: z.array(z.object({ type: z.string(), minutes })).nullish(),
    })
    .nullish(),
});

/** The powers of ten from the API's units to the measurement's. */
const POWERS: Readonly<Record<string, number>> = {
  "distance.millimeters": -3,
  "height.heightMillimeters": -1,
  "weight.weightGrams": -3,
};

const read = (value: number | string, path: string): Decimal | undefined => {
  const exact = decimal(value);
  const scaled = exact && scale(exact, POWERS[path] ?? 0);
  // The weight is the one member that is a double and scaled.
  return scaled && path === "weight.weightGrams"
    ? nearestDouble(scaled)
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
  const times = payload(member, interval, data).interval;
  const path = `${member}.interval`;
  return [
    timestampAt(times, "startTime", "startUtcOffset", path),
    timestampAt(times, "endTime", "endUtcOffset", path),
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
    const zone = new Zone(timeZone, "timeZone");
    return periodIn(zone, zone.day(date, `${member}.date`), false);
  }
  if (temporal === "Period") {
    const [start, end] = bounds(member, data);
    return { effectivePeriod: period(start, end, `${member}.interval`) };
  }
  const { text } = timestampAt(
    payload(member, sample, data).sampleTime,
    "physicalTime",
    "utcOffset",
    `${member}.sampleTime`,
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
  const admitted = new Set((tokens.get("sleep") ?? []).map(({ path }) => path));
  const values = new Map<string, Decimal | undefined>();
  const omissions: Omission[] = [];
  const state = (
    path: string,
    value: number | string | null | undefined,
    divisor: 60 | 3600,
  ): void => {
    if (value === null || value === undefined) return;
    const seconds = Number(value) * 60;
    if (admitted.has(path)) {
      values.set(path, duration(seconds, divisor, fits(seconds, start, end)));
    } else omissions.push(omission(path, "unsupported-value"));
  };
  state("sleep.summary.minutesAsleep", summary?.minutesAsleep, 3600);
  for (const { type, minutes: stage } of stages) {
    state(`sleep.summary.stagesSummary[type=${type}].minutes`, stage, 60);
  }
  return convertSource(
    source,
    context,
    { effectivePeriod: period(start, end, "sleep.interval") },
    values,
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

const tokenOf = (member: string): string =>
  member.replace(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`);

/**
 * Converts one data point of the Google Health API, as `dataPoints.list` returns it.
 *
 * The member that holds the data, such as `weight`, selects the conversion. A type the guide does
 * not name is omitted.
 */
export const convertDataPoint = async (
  point: unknown,
  context: GoogleHealthContext,
): Promise<ConversionResult> => {
  const { name, dataSource, ...members } = parsePayload(dataPoint, point);
  const stated = Object.keys(members).filter(
    (key) => (members[key] ?? null) !== null,
  );
  const [member, ...others] = stated.filter((key) => tokens.has(tokenOf(key)));
  // Without a member the guide knows, `name` states the type, or else the member itself.
  const [unknown] = stated;
  const type = NAME.exec(name ?? "")?.[1] ?? (unknown && tokenOf(unknown));
  const token = member ? tokenOf(member) : type;
  if (token === undefined || others.length > 0) {
    throw new ConversionError(
      "invalid-payload",
      "payload",
      "must carry the data of one type.",
    );
  }
  const source: Source = {
    provider: "google-health-api",
    token,
    id: nativeId(name, token, context.importKey),
    scope: requireScope("account", context.account),
    manual: dataSource?.recordingMethod === "MANUAL",
  };
  const [first, ...rest] = tokens.get(token) ?? [];
  if (first === undefined) return omitted(source, token, "not-admitted");
  const { path, measurement, omission: refused, diagnostic } = first;
  if (refused) return omitted(source, path, refused, diagnostic);
  if (member === undefined) {
    const element = rest.length === 0 ? path : token;
    return omitted(source, element, "missing-required-evidence");
  }
  const data = members[member];
  if (member === "sleep") return convertSleep(source, data, context);
  if (member === "bloodGlucose") {
    const { specimen } = payload(
      member,
      z.object({ specimen: z.string().nullish() }),
      data,
    );
    if ((specimen ?? "SPECIMEN_UNSPECIFIED") !== "SPECIMEN_UNSPECIFIED") {
      return omitted(source, "bloodGlucose.specimen", "unsupported-value");
    }
  }
  const effective = effectiveOf(
    member,
    data,
    measurements[measurement ?? ""]?.effective,
    context.timeZone,
  );
  if (member === "exercise") {
    const { exerciseType } = payload(
      member,
      z.object({ exerciseType: z.string().nullish() }),
      data,
    );
    return convertActivityType(source, context, effective, exerciseType);
  }
  return convertSource(
    source,
    context,
    effective,
    readMembers(source, point, read),
  );
};
