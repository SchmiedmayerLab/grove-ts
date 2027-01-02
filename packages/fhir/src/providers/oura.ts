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
  convertActivityType,
  convertSource,
  omitted,
  parsePayload,
  readMembers,
  requireScope,
  type ConversionContext,
  type ConversionResult,
  type Source,
} from "./conversion.js";
import { decimal, duration } from "./decimal.js";
import { fits, period, timestamp } from "./timestamp.js";
import { periodIn, Zone } from "./zone.js";

export type {
  ConversionResult,
  Omission,
  OmissionDiagnostic,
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

type Convert<Context> = (
  document: unknown,
  context: Context,
) => Promise<ConversionResult>;

const id = z.string().min(1);

const source = (
  token: string,
  documentId: string,
  { documentKeySpace }: OuraContext,
): Source => ({
  provider: "oura",
  token,
  id: documentId,
  scope: requireScope("documentKeySpace", documentKeySpace),
});

/** The conversion of a daily document over its civil day, or between `hour` on both dates. */
const daily =
  (token: string, hour?: number): Convert<OuraDayContext> =>
  async (document, context) => {
    const { id: documentId, day } = parsePayload(
      z.object({ id, day: z.string() }),
      document,
    );
    const zone = new Zone(context.timeZone, "timeZone");
    const record = source(token, documentId, context);
    return convertSource(
      record,
      context,
      periodIn(zone, zone.day(day, "day", hour), false),
      readMembers(record, document),
    );
  };

/** Converts a `daily_activity` document over its activity day, from 04:00 to 04:00. */
export const convertDailyActivity: Convert<OuraDayContext> = daily(
  "daily_activity",
  4,
);
/** Converts a `daily_spo2` document. */
export const convertDailySpo2: Convert<OuraDayContext> = daily("daily_spo2");
/** Converts a `daily_cardiovascular_age` document. */
export const convertDailyCardiovascularAge: Convert<OuraDayContext> = daily(
  "daily_cardiovascular_age",
);
/** Converts a `daily_readiness` document. */
export const convertDailyReadiness: Convert<OuraDayContext> =
  daily("daily_readiness");

/** Converts a `vO2_max` document at its exact timestamp. */
export const convertVo2Max: Convert<OuraContext> = async (
  document,
  context,
) => {
  const values = parsePayload(
    z.object({ id, timestamp: z.string() }),
    document,
  );
  const { text } = timestamp(values.timestamp, "timestamp");
  const record = source("vO2_max", values.id, context);
  return convertSource(
    record,
    context,
    { effectiveDateTime: text },
    readMembers(record, document),
  );
};

/** Converts a `workout` document over its exact period, with Oura's `activity` as text. */
export const convertWorkout: Convert<OuraContext> = async (
  document,
  context,
) => {
  const values = parsePayload(
    z.object({
      id,
      activity: z.string().nullish(),
      source: z.string().nullish(),
      start_datetime: z.string(),
      end_datetime: z.string(),
    }),
    document,
  );
  const start = timestamp(values.start_datetime, "start_datetime");
  const end = timestamp(values.end_datetime, "end_datetime");
  return convertActivityType(
    {
      ...source("workout", values.id, context),
      manual: values.source === "manual",
    },
    context,
    { effectivePeriod: period(start, end, "end_datetime") },
    values.activity,
  );
};

const sleep = z.object({
  id,
  type: z.string().nullish(),
  bedtime_start: z.string().nullish(),
  bedtime_end: z.string().nullish(),
});

/**
 * Converts a `sleep` document over its exact bedtime.
 *
 * A sleep the user deleted, or rejected as falsely detected (`rest`), is omitted, and so is one
 * that lacks a bedtime.
 */
export const convertSleep: Convert<OuraContext> = async (document, context) => {
  const values = parsePayload(sleep, document);
  const record = source("sleep", values.id, context);
  if (values.type === "deleted" || values.type === "rest") {
    return omitted(record, "type", "unsupported-value");
  }
  const bedtime = (name: "bedtime_end" | "bedtime_start") => {
    const stated = values[name];
    return typeof stated === "string" ? timestamp(stated, name) : undefined;
  };
  const start = bedtime("bedtime_start");
  const end = bedtime("bedtime_end");
  if (!start || !end) {
    const path = start ? "bedtime_end" : "bedtime_start";
    return omitted(record, path, "missing-required-evidence");
  }
  return convertSource(
    record,
    context,
    { effectivePeriod: period(start, end, "bedtime_end") },
    readMembers(record, document, (value, path) => {
      if (!path.endsWith("_duration") && path !== "awake_time") {
        return decimal(value);
      }
      const seconds = Number(value);
      return duration(
        seconds,
        path === "total_sleep_duration" ? 3600 : 60,
        fits(seconds, start, end),
      );
    }),
  );
};
