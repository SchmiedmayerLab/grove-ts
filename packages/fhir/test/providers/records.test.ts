//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { convertRecording } from "../../src/exchange/index.js";
import { sources } from "../../src/providers/contract.generated.js";
import type { ConversionResult } from "../../src/providers/conversion.js";
import { convertDataPoint } from "../../src/providers/google-health.js";
import * as Oura from "../../src/providers/oura.js";
import {
  convertActivity,
  convertGroup,
  convertSleep,
} from "../../src/providers/withings.js";
import { Zone } from "../../src/providers/zone.js";
import { account, observations, producer, recordedAt } from "./support.js";

// The inputs are those of Grove Swift's `structuredCoverage` and `ProviderSemanticVectorTests`,
// written as the providers' payloads, or as read members where no payload can state them.

const timeZone = "America/Los_Angeles";
const zone = new Zone(timeZone, "timeZone");
const END = 1_800_000_000_000;
const utc = (epoch: number) =>
  new Date(epoch).toISOString().replace(".000", "");

const accountContext = async () => ({
  producer: await producer,
  account,
  recordedAt,
  timeZone,
  importKey: "activity",
});
const ouraContext = async () => ({
  producer: await producer,
  documentKeySpace: {
    system: "https://cloud.ouraring.com/document-id",
    value: "global",
  },
  recordedAt,
  timeZone,
});

const withings = async (): Promise<ConversionResult[]> => {
  const context = await accountContext();
  const types = [
    1, 4, 5, 6, 8, 11, 54, 71, 73, 76, 77, 88, 91, 123, 155, 167, 168, 169, 170,
  ];
  return [
    ...(await convertGroup(
      {
        id: "group",
        epoch: END,
        measures: [
          ...types.map((type) => ({ type, value: 50, unit: 0 })),
          { type: 9, value: 80, unit: 0 },
          { type: 10, value: 120, unit: 0 },
        ],
      },
      zone,
      context,
    )),
    ...(await convertActivity(
      {
        date: "2026-11-01",
        timezone: timeZone,
        steps: 1000,
        distance: 750,
        calories: 100,
      },
      context,
    )),
    ...(await convertSleep(
      {
        id: "sleep",
        start: END - 28_800_000,
        end: END,
        data: {
          deepsleepduration: 3600,
          remsleepduration: 7200,
          lightsleepduration: 14_400,
          wakeupduration: 3600,
          hr_average: 60,
          rr_average: 15,
        },
      },
      zone,
      context,
    )),
  ];
};

const oura = async (): Promise<ConversionResult[]> => {
  const context = await ouraContext();
  const day = "2026-11-01";
  return Promise.all([
    Oura.convertDailyActivity(
      {
        id: "activity",
        day,
        steps: 1000,
        active_calories: 100,
        equivalent_walking_distance: 750,
      },
      context,
    ),
    Oura.convertSleep(
      {
        id: "sleep",
        bedtime_start: utc(END - 28_800_000),
        bedtime_end: utc(END),
        total_sleep_duration: 25_200,
        deep_sleep_duration: 3600,
        rem_sleep_duration: 7200,
        light_sleep_duration: 14_400,
        awake_time: 3600,
        lowest_heart_rate: 50,
        average_breath: 15,
      },
      context,
    ),
    Oura.convertDailySpo2(
      { id: "oxygen", day, spo2_percentage: { average: 97 } },
      context,
    ),
    Oura.convertVo2Max(
      { id: "vo2", timestamp: utc(END), vo2_max: 50 },
      context,
    ),
    Oura.convertDailyCardiovascularAge(
      { id: "age", day, vascular_age: 40 },
      context,
    ),
    Oura.convertDailyReadiness({ id: "readiness", day, score: 80 }, context),
  ]);
};

const google = async (): Promise<ConversionResult[]> => {
  const context = { ...(await accountContext()), importKey: "native-one" };
  const sampleTime = { physicalTime: utc(END), utcOffset: "0s" };
  const interval = {
    startTime: utc(END - 28_800_000),
    startUtcOffset: "0s",
    endTime: utc(END),
    endUtcOffset: "0s",
  };
  const date = { year: 2026, month: 11, day: 1 };
  const stage = (type: string, minutes: string) => ({ type, minutes });
  const points: object[] = [
    { steps: { count: "100", interval } },
    { distance: { millimeters: "1250", interval } },
    { activeEnergyBurned: { kcal: 25, interval } },
    { weight: { weightGrams: 72_500, sampleTime } },
    { bodyFat: { percentage: 25, sampleTime } },
    { height: { heightMillimeters: "1750", sampleTime } },
    { vo2Max: { vo2Max: 50, sampleTime } },
    { dailyOxygenSaturation: { averagePercentage: 97, date } },
    {
      heartRateVariability: {
        rootMeanSquareOfSuccessiveDifferencesMilliseconds: 30,
        standardDeviationMilliseconds: 25,
        sampleTime,
      },
    },
    { dailyRestingHeartRate: { beatsPerMinute: "65", date } },
    { dailyRespiratoryRate: { breathsPerMinute: 15, date } },
    { bloodGlucose: { bloodGlucoseMilligramsPerDeciliter: 95, sampleTime } },
    { coreBodyTemperature: { temperatureCelsius: 37, sampleTime } },
    { floors: { count: "3", interval } },
    { basalEnergyBurned: { kcal: 500, interval } },
    {
      sleep: {
        interval,
        summary: {
          minutesAsleep: "420",
          stagesSummary: [
            stage("DEEP", "60"),
            stage("REM", "120"),
            stage("LIGHT", "240"),
            stage("AWAKE", "60"),
          ],
        },
      },
    },
  ];
  return Promise.all(points.map((point) => convertDataPoint(point, context)));
};

const recordings = async (): Promise<ConversionResult[]> => {
  const { producer: shared } = await accountContext();
  const { documentKeySpace } = await ouraContext();
  const streams = [
    "google-health-api/heart-rate",
    "oura/heartrate",
    "withings/activityIntraday",
    "withings/sleepIntraday",
  ] as const;
  return Promise.all(
    streams.map((source) =>
      convertRecording(
        {
          source,
          importKey: "native-one",
          title: "Provider fixture",
          bytes: new TextEncoder().encode(
            ' {"samples": [{"value": 71.00, "timestamp": 1800000000}]}\n',
          ),
          path: "recordings/native.json",
          admission: "caller-authorized-opaque-payload",
        },
        {
          producer: shared,
          recordedAt,
          scope: source === "oura/heartrate" ? documentKeySpace : account,
        },
      ),
    ),
  );
};

/** Tokens the guide admits that this package omits. */
const WITHHELD = new Set([
  // The members of the pressure pair, which convert as `getmeas:9+10`.
  "getmeas:9",
  "getmeas:10",
  // The evidence is missing.
  "getmeas:135",
  "getmeas:136",
  "getmeas:137",
  "getmeas:138",
  "getmeas:196",
]);

test.each([
  ["withings", withings],
  ["oura", oura],
  ["google-health-api", google],
] as const)(
  "converts every admitted element of %s",
  async (provider, convert) => {
    const results = await convert();
    expect(results.flatMap(({ omissions }) => omissions)).toEqual([]);
    const converted = results.map((result) => [
      result.sourceToken,
      observations(result).length,
    ]);
    const admitted = Object.entries(sources[provider].tokens)
      .map(
        ([token, elements]) =>
          [
            token,
            elements.filter(({ measurement }) => measurement).length,
          ] as const,
      )
      .filter(([token, count]) => count > 0 && !WITHHELD.has(token));
    expect(Object.fromEntries(converted)).toEqual(Object.fromEntries(admitted));
  },
);

test("references every admitted native stream", async () => {
  const results = await recordings();
  expect(results.every(({ record }) => record !== undefined)).toBe(true);
});
