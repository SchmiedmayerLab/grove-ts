//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { convertDataPoint } from "../../src/providers/google-health.js";
import {
  account,
  manualEntry,
  observations,
  producer,
  recordedAt,
  recordingMethods,
} from "./support.js";

const context = async () => ({
  producer: await producer,
  account,
  recordedAt,
  timeZone: "America/Los_Angeles",
});
const nameOf = (type: string, user = "me") =>
  `users/${user}/dataTypes/${type}/dataPoints/point-1`;
const sampleTime = {
  physicalTime: "2026-08-20T15:25:00.120Z",
  utcOffset: "-25200s",
};
const interval = {
  startTime: "2026-08-20T06:00:00Z",
  startUtcOffset: "-25200s",
  endTime: "2026-08-20T13:30:00Z",
  endUtcOffset: "-25200s",
};
const weight = {
  name: nameOf("weight"),
  dataSource: { platform: "FITBIT" },
  weight: { weightGrams: 72_501, sampleTime },
};

test.each([
  ["steps", { steps: { count: "1042", interval } }, 1042, "{steps}"],
  ["steps", { steps: { count: "0", interval } }, 0, "{steps}"],
  ["distance", { distance: { millimeters: "4820500", interval } }, 4820.5, "m"],
  ["floors", { floors: { count: "6", interval } }, 6, "{flights}"],
  [
    "active-energy-burned",
    { activeEnergyBurned: { kcal: 312.5, interval } },
    312.5,
    "kcal",
  ],
  [
    "basal-energy-burned",
    { basalEnergyBurned: { kcal: 68.4, interval } },
    68.4,
    "kcal",
  ],
  ["weight", { weight: weight.weight }, 72.501, "kg"],
  // A weight entered in pounds; the division has 17 digits.
  [
    "weight",
    { weight: { weightGrams: 36_468.826548000005, sampleTime } },
    36.468826548,
    "kg",
  ],
  [
    "height",
    { height: { heightMillimeters: "1712", sampleTime } },
    171.2,
    "cm",
  ],
  ["body-fat", { bodyFat: { percentage: 23.5, sampleTime } }, 23.5, "%"],
  ["vo2-max", { vo2Max: { vo2Max: 41.2, sampleTime } }, 41.2, "mL/kg/min"],
  [
    "core-body-temperature",
    { coreBodyTemperature: { temperatureCelsius: 37.1, sampleTime } },
    37.1,
    "Cel",
  ],
  [
    "blood-glucose",
    {
      bloodGlucose: {
        bloodGlucoseMilligramsPerDeciliter: 104,
        specimen: "SPECIMEN_UNSPECIFIED",
        sampleTime,
      },
    },
    104,
    "mg/dL",
  ],
  [
    "daily-resting-heart-rate",
    {
      dailyRestingHeartRate: {
        beatsPerMinute: "61",
        date: { year: 2026, month: 8, day: 20 },
      },
    },
    61,
    "/min",
  ],
])("converts %s", async (type, data, value, code) => {
  const result = await convertDataPoint(
    { name: nameOf(type), ...data },
    await context(),
  );
  expect(result).toMatchObject({
    id: "point-1",
    sourceToken: type,
    omissions: [],
  });
  expect(observations(result)).toMatchObject([
    { valueQuantity: { value, code } },
  ]);
  expect(JSON.parse(JSON.stringify(result.record))).toStrictEqual(
    result.record,
  );
});

test.each([
  ["2026-08-20T15:25:00Z", "-25200s", "2026-08-20T08:25:00-07:00"],
  ["2026-08-20T15:25:00.120Z", "0s", "2026-08-20T15:25:00.120Z"],
  ["2026-08-20T20:25:00.123456Z", "19800s", "2026-08-21T01:55:00.123456+05:30"],
  [
    "2026-08-20T15:25:00.123456789Z",
    "20700s",
    "2026-08-20T21:10:00.123456789+05:45",
  ],
  ["2026-08-20T15:25:00Z", "-25200.000s", "2026-08-20T08:25:00-07:00"],
  ["1969-12-31T23:59:59.500Z", "3600s", "1970-01-01T00:59:59.500+01:00"],
])("states %s at the offset %s", async (physicalTime, utcOffset, expected) => {
  const result = await convertDataPoint(
    {
      ...weight,
      weight: { weightGrams: 72_501, sampleTime: { physicalTime, utcOffset } },
    },
    await context(),
  );
  expect(observations(result)[0]?.effectiveDateTime).toBe(expected);
});

test("keeps the offset of each end of an interval", async () => {
  const result = await convertDataPoint(
    {
      name: nameOf("steps"),
      steps: {
        count: "10",
        interval: {
          startTime: "2026-11-01T08:30:00Z",
          startUtcOffset: "-25200s",
          endTime: "2026-11-01T09:30:00Z",
          endUtcOffset: "-28800s",
        },
      },
    },
    await context(),
  );
  expect(observations(result)[0]?.effectivePeriod).toEqual({
    start: "2026-11-01T01:30:00-07:00",
    end: "2026-11-01T01:30:00-08:00",
  });
});

test.each([
  ["2026-11-01T09:30:00.000000003Z", true],
  ["2026-11-01T09:30:00.000000002Z", false],
  ["2026-11-01T09:30:00.000000001Z", false],
])(
  "compares the ends of an interval at every fraction digit, end %s",
  async (endTime, admitted) => {
    const steps = {
      name: nameOf("steps"),
      steps: {
        count: "10",
        interval: {
          startTime: "2026-11-01T09:30:00.000000002Z",
          startUtcOffset: "-25200s",
          endTime,
          endUtcOffset: "-28800s",
        },
      },
    };
    const conversion = convertDataPoint(steps, await context());
    if (admitted) {
      expect(observations(await conversion)[0]?.effectivePeriod).toEqual({
        start: "2026-11-01T02:30:00.000000002-07:00",
        end: "2026-11-01T01:30:00.000000003-08:00",
      });
    } else {
      await expect(conversion).rejects.toMatchObject({
        code: "invalid-payload",
        path: "steps.interval",
      });
    }
  },
);

test("gives a mean per day its method and both variabilities one record", async () => {
  const daily = await convertDataPoint(
    {
      name: nameOf("daily-respiratory-rate"),
      dailyRespiratoryRate: {
        breathsPerMinute: 14.8,
        date: { year: 2026, month: 8, day: 20 },
      },
    },
    await context(),
  );
  // Google names no zone, so none is stated.
  expect(JSON.stringify(daily.record)).not.toContain("timezone");
  expect(observations(daily)).toMatchObject([
    {
      method: { coding: [{ code: "daily-mean" }] },
      effectivePeriod: {
        start: "2026-08-20T00:00:00-07:00",
        end: "2026-08-21T00:00:00-07:00",
      },
    },
  ]);
  const variability = await convertDataPoint(
    {
      name: nameOf("heart-rate-variability"),
      heartRateVariability: {
        rootMeanSquareOfSuccessiveDifferencesMilliseconds: 38,
        standardDeviationMilliseconds: 54,
        sampleTime,
      },
    },
    await context(),
  );
  expect(
    observations(variability).map((entry) => entry.valueQuantity?.value),
  ).toEqual([38, 54]);
});

describe("sleep", () => {
  const sleep = (stagesSummary: object[], minutesAsleep?: string) => ({
    name: nameOf("sleep"),
    sleep: {
      interval,
      type: "STAGES",
      summary: { minutesAsleep, stagesSummary },
    },
  });

  test("converts the stages in minutes and the sleep in hours", async () => {
    const result = await convertDataPoint(
      sleep(
        [
          { type: "AWAKE", minutes: "31", count: "4" },
          { type: "REM", minutes: 0 },
          { type: "DEEP", minutes: "92" },
          { type: "RESTLESS", minutes: "5" },
        ],
        "419",
      ),
      await context(),
    );
    expect(
      observations(result).map((entry) => [
        entry.valueQuantity?.value,
        entry.valueQuantity?.code,
      ]),
    ).toEqual([
      [6.9833, "h"],
      [92, "min"],
      [0, "min"],
      [31, "min"],
    ]);
    expect(result.omissions).toMatchObject([
      {
        element: "sleep.summary.stagesSummary[type=RESTLESS].minutes",
        reason: "unsupported-value",
        diagnostic: "mobile-input.unsupported-source-value",
      },
    ]);
  });

  test("refuses a stage longer than the sleep or stated twice", async () => {
    const long = await convertDataPoint(
      sleep([{ type: "DEEP", minutes: "451" }]),
      await context(),
    );
    expect(long.record).toBeUndefined();
    expect(long.omissions).toMatchObject([{ reason: "invalid-value" }]);
    const deep = { type: "DEEP", minutes: "10" };
    await expect(
      convertDataPoint(sleep([deep, deep]), await context()),
    ).rejects.toMatchObject({ path: "sleep.summary.stagesSummary" });
  });
});

test.each([
  [
    "bloodGlucose.specimen",
    "unsupported-value",
    "blood-glucose",
    {
      bloodGlucose: {
        bloodGlucoseMilligramsPerDeciliter: 104,
        specimen: "TEARS",
        sampleTime,
      },
    },
  ],
  [
    "bloodGlucose.specimen",
    "unsupported-value",
    "blood-glucose",
    {
      bloodGlucose: {
        bloodGlucoseMilligramsPerDeciliter: 104,
        specimen: "",
        sampleTime,
      },
    },
  ],
  [
    "exercise.exerciseType",
    "unsupported-value",
    "exercise",
    { exercise: { interval, exerciseType: "EXERCISE_TYPE_UNSPECIFIED" } },
  ],
  [
    "exercise.exerciseType",
    "missing-required-evidence",
    "exercise",
    { exercise: { interval } },
  ],
  ["payload", "not-yet-implemented", "heart-rate", { heartRate: {} }],
  ["altitude", "not-admitted", "altitude", { altitude: {} }],
  ["weight.weightGrams", "missing-required-evidence", "weight", {}],
  [
    "bodyFat.percentage",
    "invalid-value",
    "body-fat",
    { bodyFat: { percentage: 101, sampleTime } },
  ],
  [
    "distance.millimeters",
    "invalid-value",
    "distance",
    { distance: { millimeters: "90071992547409931", interval } },
  ],
  [
    "heart-rate-variability",
    "missing-required-evidence",
    "heart-rate-variability",
    { heartRateVariability: { sampleTime } },
  ],
])("omits %s as %s", async (element, reason, type, data) => {
  const result = await convertDataPoint(
    { name: nameOf(type), ...data },
    await context(),
  );
  expect(result.record).toBeUndefined();
  expect(result.omissions).toMatchObject([{ element, reason }]);
});

test.each([
  [
    "mobile-input.unclassified",
    "distance",
    { distance: { millimeters: "90071992547409931", interval } },
  ],
  [
    "mobile-input.value-outside-domain",
    "distance",
    { distance: { millimeters: "-90071992547409931", interval } },
  ],
  [
    "mobile-input.value-outside-domain",
    "body-fat",
    { bodyFat: { percentage: 101, sampleTime } },
  ],
  [
    "mobile-input.unsupported-source-value",
    "blood-glucose",
    {
      bloodGlucose: {
        bloodGlucoseMilligramsPerDeciliter: 104,
        specimen: "TEARS",
        sampleTime,
      },
    },
  ],
  ["mobile-input.not-yet-convertible", "heart-rate", { heartRate: {} }],
  ["mobile-input.required-metadata-missing", "weight", {}],
  ["mobile-input.required-metadata-missing", "weight", { weight: null }],
])("reports %s", async (diagnostic, type, data) => {
  const { omissions } = await convertDataPoint(
    { name: nameOf(type), ...data },
    await context(),
  );
  expect(omissions).toMatchObject([{ diagnostic }]);
});

test("ignores members it does not know", async () => {
  const point = {
    ...weight,
    updateTime: "2026-08-20T15:26:00Z",
    labels: {},
    steps: null,
  };
  const [known, extended] = [
    await convertDataPoint(weight, await context()),
    await convertDataPoint(point, await context()),
  ];
  expect(extended).toEqual(known);
});

test.each<[string, object]>([
  ["constructor", { name: nameOf("constructor") }],
  ["constructor", { name: nameOf("constructor"), constructor: {} }],
  ["altitude", { name: nameOf("altitude"), altitude: {} }],
  ["altitude", { dataSource: {}, altitude: {} }],
])("omits %s, which the guide does not name", async (type, point) => {
  const result = await convertDataPoint(point, {
    ...(await context()),
    importKey: "point-1",
  });
  expect(result).toEqual({
    id: "point-1",
    sourceToken: type,
    omissions: [
      {
        element: type,
        reason: "not-admitted",
        diagnostic: "mobile-input.unsupported-source-type",
      },
    ],
  });
});

test("identifies a data point by the last segment of its name", async () => {
  const versions = await Promise.all(
    [
      weight,
      { ...weight, name: nameOf("weight", "1234567890") },
      { ...weight, name: "" },
    ].map(
      async (point) =>
        (
          await convertDataPoint(point, {
            ...(await context()),
            importKey: "point-1",
          })
        ).record?.version.value,
    ),
  );
  expect(new Set(versions).size).toBe(1);
});

test.each<[string, object]>([
  ["name", { ...weight, name: nameOf("steps") }],
  ["name", { ...weight, name: "point-1" }],
  ["importKey", { weight: weight.weight }],
  ["payload", { ...weight, steps: { count: "1", interval } }],
  ["payload", { dataSource: {} }],
  ["weight.sampleTime", { ...weight, weight: { weightGrams: 1 } }],
  [
    "weight.sampleTime.utcOffset",
    {
      ...weight,
      weight: {
        weightGrams: 1,
        sampleTime: { ...sampleTime, utcOffset: "1234s" },
      },
    },
  ],
  [
    "weight.sampleTime.utcOffset",
    {
      ...weight,
      weight: {
        weightGrams: 1,
        sampleTime: { ...sampleTime, utcOffset: "54000s" },
      },
    },
  ],
  [
    "weight.weightGrams",
    { ...weight, weight: { weightGrams: "1.5", sampleTime } },
  ],
  [
    "steps.interval",
    {
      name: nameOf("steps"),
      steps: {
        count: "1",
        interval: { ...interval, endTime: interval.startTime },
      },
    },
  ],
  [
    "dailyRestingHeartRate.date.day",
    {
      name: nameOf("daily-resting-heart-rate"),
      dailyRestingHeartRate: {
        beatsPerMinute: "61",
        date: { year: 2026, month: 8, day: 0 },
      },
    },
  ],
])("refuses a faulty %s", async (path, point) => {
  await expect(convertDataPoint(point, await context())).rejects.toMatchObject({
    code: "invalid-payload",
    path,
  });
});

test.each([
  ["WEIGHTLIFTING", ["strength-training", "WEIGHTLIFTING"], undefined],
  ["OTHER", ["other", "OTHER"], undefined],
  ["EXERCISE_TYPE_FROM_LATER", ["other"], "EXERCISE_TYPE_FROM_LATER"],
  // A name every object inherits.
  ["constructor", ["other"], "constructor"],
])("converts an exercise of the type %s", async (exerciseType, codes, text) => {
  const result = await convertDataPoint(
    { name: nameOf("exercise"), exercise: { interval, exerciseType } },
    await context(),
  );
  const systems = [
    "https://grovealliance.org/fhir/mobile/CodeSystem/grove-workout-activity",
    "https://grovealliance.org/fhir/google-health/CodeSystem/google-health-exercise-type",
  ];
  const [observation] = observations(result);
  expect(observation?.effectivePeriod).toMatchObject({
    start: "2026-08-19T23:00:00-07:00",
  });
  expect(observation?.valueCodeableConcept).toStrictEqual({
    coding: codes.map((code, index) => ({ system: systems[index], code })),
    ...(text !== undefined && { text }),
  });
});

test.each([
  ["MANUAL", manualEntry],
  ["ACTIVELY_MEASURED", undefined],
  [undefined, undefined],
])("states the recording method %s", async (recordingMethod, method) => {
  const dataSource = { platform: "FITBIT", recordingMethod };
  const data = [
    weight,
    { name: nameOf("exercise"), exercise: { interval, exerciseType: "GOLF" } },
    {
      name: nameOf("sleep"),
      sleep: {
        interval,
        summary: {
          minutesAsleep: "60",
          stagesSummary: [{ type: "DEEP", minutes: "60" }],
        },
      },
    },
  ];
  const results = await Promise.all(
    data.map(async (point) =>
      convertDataPoint({ ...point, dataSource }, await context()),
    ),
  );
  // One each, and the two outputs of the sleep.
  expect(results.flatMap(recordingMethods)).toEqual([
    method,
    method,
    method,
    method,
  ]);
});
