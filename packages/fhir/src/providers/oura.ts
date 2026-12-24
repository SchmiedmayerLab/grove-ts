//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { z } from "zod";
import type { BusinessIdentifier } from "../exchange/identity.js";
import {
  convertSource,
  omitted,
  parsePayload,
  requireScope,
  type ConversionContext,
  type ConversionResult,
  type Omission,
  type Reading,
  type Source,
} from "./conversion.js";
import { decimal } from "./decimal.js";
import { fits, period, timestamp } from "./timestamp.js";
import { periodIn, Zone } from "./zone.js";

export type {
  ConversionResult,
  Omission,
  OmissionReason,
} from "./conversion.js";

export interface OuraContext extends ConversionContext {
  /** The deployment's name for Oura's global document identifiers, never a value of one account. */
  readonly documentKeySpace: BusinessIdentifier;
}

export interface OuraDayContext extends OuraContext {
  /**
   * The participant's IANA time zone on that day, from the device or the participant. Oura states
   * none, and neither an offset nor the server's zone is evidence of it.
   */
  readonly timeZone: string;
}

const id = z.string().min(1);
const amount = z.number().nullish();
const day = z.object({ id, day: z.string() });

const source = (token: string, id: string, context: OuraContext): Source => ({
  provider: "oura",
  token,
  id,
  scope: requireScope("documentKeySpace", context.documentKeySpace),
});

/** The readings of the members a document states. */
const readings = (
  values: Readonly<Record<string, number | null | undefined>>,
): Reading[] =>
  Object.entries(values).flatMap(([path, value]) =>
    typeof value === "number" ? [{ path, value: decimal(value) }] : [],
  );

const convertDay = async (
  token: string,
  document: z.output<typeof day>,
  context: OuraDayContext,
  values: Readonly<Record<string, number | null | undefined>>,
  hour?: number,
): Promise<ConversionResult> => {
  const zone = new Zone(context.timeZone, "timeZone");
  return convertSource(
    source(token, document.id, context),
    context,
    periodIn(zone, zone.day(document.day, "day", hour), false),
    readings(values),
  );
};

/** Converts a `daily_activity` document over its activity day, from 04:00 to 04:00. */
export const convertDailyActivity = async (
  document: unknown,
  context: OuraDayContext,
): Promise<ConversionResult> => {
  const values = parsePayload(
    day.extend({
      steps: amount,
      active_calories: amount,
      equivalent_walking_distance: amount,
    }),
    document,
  );
  const { steps, active_calories, equivalent_walking_distance } = values;
  return convertDay(
    "daily_activity",
    values,
    context,
    { steps, active_calories, equivalent_walking_distance },
    4,
  );
};

/** Converts a `daily_spo2` document. */
export const convertDailySpo2 = async (
  document: unknown,
  context: OuraDayContext,
): Promise<ConversionResult> => {
  const values = parsePayload(
    day.extend({ spo2_percentage: z.object({ average: amount }).nullish() }),
    document,
  );
  return convertDay("daily_spo2", values, context, {
    "spo2_percentage.average": values.spo2_percentage?.average,
  });
};

/** Converts a `daily_cardiovascular_age` document. */
export const convertDailyCardiovascularAge = async (
  document: unknown,
  context: OuraDayContext,
): Promise<ConversionResult> => {
  const values = parsePayload(day.extend({ vascular_age: amount }), document);
  const { vascular_age } = values;
  return convertDay("daily_cardiovascular_age", values, context, {
    vascular_age,
  });
};

/** Converts a `daily_readiness` document. */
export const convertDailyReadiness = async (
  document: unknown,
  context: OuraDayContext,
): Promise<ConversionResult> => {
  const values = parsePayload(day.extend({ score: amount }), document);
  return convertDay("daily_readiness", values, context, {
    score: values.score,
  });
};

/** Converts a `vO2_max` document at its exact timestamp. */
export const convertVo2Max = async (
  document: unknown,
  context: OuraContext,
): Promise<ConversionResult> => {
  const values = parsePayload(
    z.object({ id, timestamp: z.string(), vo2_max: amount }),
    document,
  );
  const { text } = timestamp(values.timestamp, "timestamp");
  return convertSource(
    source("vO2_max", values.id, context),
    context,
    { effectiveDateTime: text },
    readings({ vo2_max: values.vo2_max }),
  );
};

const sleep = z.object({
  id,
  type: z.string().nullish(),
  bedtime_start: z.string(),
  bedtime_end: z.string(),
  total_sleep_duration: amount,
  deep_sleep_duration: amount,
  rem_sleep_duration: amount,
  light_sleep_duration: amount,
  awake_time: amount,
  lowest_heart_rate: amount,
  average_breath: amount,
  average_hrv: amount,
});

/**
 * Converts a `sleep` document over its exact bedtime.
 *
 * A sleep the user deleted, or rejected as falsely detected (`rest`), is omitted.
 */
export const convertSleep = async (
  document: unknown,
  context: OuraContext,
): Promise<ConversionResult> => {
  const values = parsePayload(sleep, document);
  const record = source("sleep", values.id, context);
  if (values.type === "deleted" || values.type === "rest") {
    return omitted(record, "type", "not-admitted");
  }
  const start = timestamp(values.bedtime_start, "bedtime_start");
  const end = timestamp(values.bedtime_end, "bedtime_end");
  const durations = (
    [
      "total_sleep_duration",
      "deep_sleep_duration",
      "rem_sleep_duration",
      "light_sleep_duration",
      "awake_time",
    ] as const
  ).flatMap((path): Reading[] => {
    const seconds = values[path];
    return typeof seconds === "number"
      ? [{ path, seconds, fits: fits(seconds, start, end) }]
      : [];
  });
  const { lowest_heart_rate, average_breath } = values;
  const omissions: Omission[] =
    typeof values.average_hrv === "number"
      ? [{ element: "average_hrv", reason: "not-admitted" }]
      : [];
  return convertSource(
    record,
    context,
    { effectivePeriod: period(start, end, "bedtime_end") },
    [...durations, ...readings({ lowest_heart_rate, average_breath })],
    omissions,
  );
};
