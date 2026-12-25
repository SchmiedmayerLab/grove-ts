//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  convertDailyActivity,
  convertDailyCardiovascularAge,
  convertDailyReadiness,
  convertDailySpo2,
  convertSleep,
  convertVo2Max,
  convertWorkout,
} from "../../src/providers/oura.js";
import {
  manualEntry,
  observations,
  producer,
  recordedAt,
  recordingMethods,
} from "./support.js";

const context = async () => ({
  producer: await producer,
  documentKeySpace: {
    system: "https://cloud.ouraring.com/document-id",
    value: "global",
  },
  recordedAt,
  timeZone: "America/Los_Angeles",
});

const sleep = {
  id: "sleep-one",
  type: "long_sleep",
  day: "2026-11-01",
  // An hour less a nanosecond apart, across a clock change.
  bedtime_start: "2026-11-01T01:30:00.123456789-07:00",
  bedtime_end: "2026-11-01T01:30:00.123456788-08:00",
  total_sleep_duration: 3599,
  deep_sleep_duration: null,
  lowest_heart_rate: 50,
  average_breath: 15.25,
};

test("converts a daily activity from 04:00 to 04:00", async () => {
  const result = await convertDailyActivity(
    {
      id: "activity-one",
      day: "2026-03-07",
      timestamp: "2026-03-07T04:00:00-08:00",
      steps: 1042,
      active_calories: 312,
      equivalent_walking_distance: 4820,
      score: 80,
    },
    await context(),
  );
  const effectivePeriod = {
    start: "2026-03-07T04:00:00-08:00",
    end: "2026-03-08T04:00:00-07:00",
  };
  expect(observations(result)).toMatchObject([
    { effectivePeriod, valueQuantity: { value: 1042, code: "{steps}" } },
    { effectivePeriod, valueQuantity: { value: 312, code: "kcal" } },
    { effectivePeriod, valueQuantity: { value: 4820, code: "m" } },
  ]);
  // Oura names no zone, so none is stated.
  expect(JSON.stringify(result.record)).not.toContain("timezone");
  expect(JSON.parse(JSON.stringify(result.record))).toStrictEqual(
    result.record,
  );
});

describe("convertSleep", () => {
  test("keeps the exact bedtime and names each aggregate", async () => {
    const result = await convertSleep(
      { ...sleep, average_hrv: 30 },
      await context(),
    );
    const effectivePeriod = {
      start: sleep.bedtime_start,
      end: sleep.bedtime_end,
    };
    expect(observations(result)).toMatchObject([
      { effectivePeriod, valueQuantity: { value: 0.9997, code: "h" } },
      {
        effectivePeriod,
        valueQuantity: { value: 50 },
        method: { coding: [{ code: "session-minimum" }] },
      },
      {
        effectivePeriod,
        valueQuantity: { value: 15.25 },
        method: { coding: [{ code: "session-mean" }] },
      },
    ]);
    expect(result.omissions).toMatchObject([
      { element: "average_hrv", reason: "not-admitted" },
    ]);
  });

  test("leaves a record out for one invalid value", async () => {
    const result = await convertSleep(
      { ...sleep, total_sleep_duration: 3600 },
      await context(),
    );
    expect(result.record).toBeUndefined();
    expect(result.omissions).toMatchObject([
      { element: "total_sleep_duration", reason: "invalid-value" },
    ]);
  });

  test.each([
    ["deleted", false],
    ["rest", false],
    ["late_nap", true],
    [null, true],
  ])("treats the type %s as converted: %s", async (type, converted) => {
    const result = await convertSleep({ ...sleep, type }, await context());
    expect(result.record !== undefined).toBe(converted);
    expect(result.omissions).toMatchObject(
      converted ? [] : [{ element: "type", reason: "unsupported-value" }],
    );
  });

  test.each([
    ["bedtime_start", { bedtime_start: null }],
    ["bedtime_start", { bedtime_start: null, bedtime_end: null }],
    ["bedtime_end", { bedtime_end: undefined }],
  ])("omits a sleep without %s", async (element, change) => {
    const result = await convertSleep({ ...sleep, ...change }, await context());
    expect(result.record).toBeUndefined();
    expect(result.omissions).toMatchObject([
      {
        element,
        reason: "missing-required-evidence",
        diagnostic: "mobile-input.required-metadata-missing",
      },
    ]);
  });

  test("refuses a malformed bedtime beside a missing one", async () => {
    const document = { ...sleep, bedtime_start: null, bedtime_end: "late" };
    await expect(convertSleep(document, await context())).rejects.toMatchObject(
      { code: "invalid-payload", path: "bedtime_end" },
    );
  });

  test.each([
    ["bedtime_start", ""],
    ["bedtime_start", "2026-11-01T01:30:00"],
    ["bedtime_start", "2026-02-30T01:30:00Z"],
    ["bedtime_start", "0000-02-28T01:30:00Z"],
    ["bedtime_start", "2026-11-01T01:30:00-00:00"],
    ["bedtime_start", "2026-11-01T01:30:00.1234567890Z"],
    ["bedtime_start", "2026-11-01T01:30:00+15:00"],
    ["bedtime_end", sleep.bedtime_start],
  ])("refuses the %s %s", async (path, value) => {
    await expect(
      convertSleep({ ...sleep, [path]: value }, await context()),
    ).rejects.toMatchObject({ code: "invalid-payload", path });
  });
});

test("converts the daily scores and the oxygen saturation", async () => {
  const day = { id: "one", day: "2026-08-20" };
  const results = [
    await convertDailySpo2(
      { ...day, spo2_percentage: { average: 100 } },
      await context(),
    ),
    await convertDailyCardiovascularAge(
      { ...day, vascular_age: 40 },
      await context(),
    ),
    await convertDailyReadiness({ ...day, score: 80 }, await context()),
  ];
  expect(results.flatMap(observations)).toMatchObject([
    {
      valueQuantity: { value: 100, code: "%" },
      method: { coding: [{ code: "daily-mean" }] },
      effectivePeriod: {
        start: "2026-08-20T00:00:00-07:00",
        end: "2026-08-21T00:00:00-07:00",
      },
    },
    { valueQuantity: { value: 40, code: "a" } },
    { valueQuantity: { value: 80, code: "{score}" } },
  ]);
});

test("keeps the exact timestamp of a VO2 max", async () => {
  const timestamp = "2026-11-01T01:30:00.120-07:00";
  const result = await convertVo2Max(
    { id: "vo2", day: "2026-11-01", timestamp, vo2_max: 45 },
    await context(),
  );
  expect(observations(result)).toMatchObject([
    { effectiveDateTime: timestamp, valueQuantity: { value: 45 } },
  ]);
});

test("reports a document without its value", async () => {
  const day = { id: "one", day: "2026-08-20" };
  const results = [
    await convertDailySpo2({ ...day, spo2_percentage: null }, await context()),
    await convertDailyCardiovascularAge(
      { ...day, vascular_age: null },
      await context(),
    ),
    await convertDailyActivity(day, await context()),
  ];
  expect(results.map(({ record, omissions }) => [record, omissions])).toEqual(
    ["spo2_percentage.average", "vascular_age", "daily_activity"].map(
      (element) => [
        undefined,
        [
          {
            element,
            reason: "missing-required-evidence",
            diagnostic: "mobile-input.required-metadata-missing",
          },
        ],
      ],
    ),
  );
});

test("requires the participant's zone and a key space", async () => {
  const document = { id: "one", day: "2026-08-20", score: 80 };
  // A missing zone must not fall back to the zone of the process.
  vi.stubEnv("TZ", "Asia/Tokyo");
  for (const timeZone of ["", undefined, null] as unknown as string[]) {
    await expect(
      convertDailyReadiness(document, { ...(await context()), timeZone }),
    ).rejects.toMatchObject({ code: "invalid-payload", path: "timeZone" });
  }
  vi.unstubAllEnvs();
  await expect(
    convertDailyReadiness(document, {
      ...(await context()),
      documentKeySpace: { system: "oura", value: "global" },
    }),
  ).rejects.toMatchObject({
    code: "invalid-configuration",
    path: "documentKeySpace.system",
  });
});

describe("convertWorkout", () => {
  const workout = {
    id: "workout-one",
    activity: "walking",
    day: "2026-08-20",
    start_datetime: "2026-08-20T07:00:00.000-07:00",
    end_datetime: "2026-08-20T07:45:00.000-07:00",
    intensity: "moderate",
    source: "confirmed",
  };

  test("keeps the activity as text and derives none from it", async () => {
    const result = await convertWorkout(workout, await context());
    expect(result.sourceToken).toBe("workout");
    expect(observations(result)[0]).toMatchObject({
      effectivePeriod: {
        start: workout.start_datetime,
        end: workout.end_datetime,
      },
    });
    expect(observations(result)[0]?.valueCodeableConcept).toStrictEqual({
      coding: [
        {
          system:
            "https://grovealliance.org/fhir/mobile/CodeSystem/grove-workout-activity",
          code: "other",
        },
      ],
      text: "walking",
    });
  });

  test.each([undefined, null, "", " "])(
    "omits the activity %o",
    async (activity) => {
      const result = await convertWorkout(
        { ...workout, activity },
        await context(),
      );
      expect(result.record).toBeUndefined();
      expect(result.omissions).toMatchObject([
        { element: "activity", reason: "missing-required-evidence" },
      ]);
    },
  );

  test("refuses a workout that does not end after its start", async () => {
    await expect(
      convertWorkout(
        { ...workout, end_datetime: workout.start_datetime },
        await context(),
      ),
    ).rejects.toMatchObject({ code: "invalid-payload", path: "end_datetime" });
  });

  test.each([
    ["manual", manualEntry],
    ["MANUAL", undefined],
    ["confirmed", undefined],
    [undefined, undefined],
  ])("states the recording method of the source %s", async (source, method) => {
    const result = await convertWorkout(
      { ...workout, source },
      await context(),
    );
    expect(recordingMethods(result)).toEqual([method]);
  });
});
