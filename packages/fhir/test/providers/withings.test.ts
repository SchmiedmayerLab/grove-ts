//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  convertActivity,
  convertMeasureGroup,
  convertSleepSummary,
  convertWorkout,
} from "../../src/providers/withings.js";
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
});

const group = {
  grpid: 4_759_723_856,
  attrib: 0,
  date: 1_787_237_100,
  created: 1_787_237_112,
  modified: 1_787_237_112,
  category: 1,
  deviceid: "synthetic-device",
  measures: [{ value: 72_501, type: 1, unit: -3 }],
};
const zone = "America/Los_Angeles";
const convertMeasures = async (...measures: number[][]) =>
  convertMeasureGroup(
    {
      ...group,
      measures: measures.map(([type, value, unit]) => ({ type, value, unit })),
    },
    zone,
    await context(),
  );

describe("convertMeasureGroup", () => {
  test("keeps a pressure pair and a pulse as separate records", async () => {
    const [pressure, pulse, ...rest] = await convertMeasures(
      [11, 72, 0],
      [10, 118, 0],
      [9, 76, 0],
    );
    expect(rest).toEqual([]);
    expect(pressure).toMatchObject({
      id: "4759723856",
      sourceToken: "getmeas:9+10",
      omissions: [],
    });
    expect(pressure && observations(pressure)).toMatchObject([
      {
        effectiveDateTime: "2026-08-20T07:45:00-07:00",
        _effectiveDateTime: {
          extension: [{ valueCode: "America/Los_Angeles" }],
        },
        component: [
          { valueQuantity: { value: 118, code: "mm[Hg]" } },
          { valueQuantity: { value: 76, code: "mm[Hg]" } },
        ],
      },
    ]);
    expect(pulse?.sourceToken).toBe("getmeas:11");
    expect(pulse?.record?.sourceRecord).not.toEqual(
      pressure?.record?.sourceRecord,
    );
  });

  test("scales exactly and states heights in centimetres", async () => {
    const results = await convertMeasures(
      [1, 72_501, -3],
      [4, 1755, -3],
      [77, 4, 1],
    );
    expect(
      results.flatMap(observations).map((entry) => entry.valueQuantity),
    ).toMatchObject([
      { value: 72.501, code: "kg" },
      { value: 175.5, code: "cm" },
      { value: 40, code: "kg" },
    ]);
  });

  test("omits what it cannot convert and keeps the rest of the group", async () => {
    const results = await convertMeasures(
      [1, 72, 0],
      [9, 80, 0],
      [54, 101, 0],
      [77, 1, 1_000_000_000],
      [130, 14, 0],
      [135, 90, 0],
      [138, 90, 0],
      [139, 1, 0],
      [174, 10, 0],
      [196, 70, 0],
      [229, 60, 0],
    );
    expect(
      results.map(({ sourceToken, record, omissions }) => [
        sourceToken,
        record !== undefined,
        ...omissions.map(({ element, reason }) => `${element}: ${reason}`),
      ]),
    ).toEqual([
      ["getmeas:9+10", false, "measure-group: missing-required-evidence"],
      ["getmeas:1", true],
      ["getmeas:54", false, "measure.value*10^unit: invalid-value"],
      ["getmeas:77", false, "measure.value*10^unit: invalid-value"],
      ["getmeas:130", false, "measure.value: unsupported-value"],
      [
        "getmeas:135",
        false,
        "measure.value*10^unit: missing-required-evidence",
      ],
      [
        "getmeas:138",
        false,
        "measure.value*10^unit: missing-required-evidence",
      ],
      ["getmeas:139", false, "measure.value: not-admitted"],
      ["getmeas:174", false, "measure.value*10^unit: not-admitted"],
      ["getmeas:196", false, "measure.value*10^unit: not-admitted"],
      ["getmeas:229", false, "measure.value*10^unit: not-admitted"],
    ]);
  });

  test("reads the ECG classification from the value alone", async () => {
    const [result] = await convertMeasures([130, 13, -1]);
    expect(result && observations(result)).toMatchObject([
      {
        meta: {
          profile: [
            "https://grovealliance.org/fhir/withings/StructureDefinition/withings-ecg-classification",
            "https://grovealliance.org/fhir/withings/StructureDefinition/withings-observation",
          ],
        },
        method: {
          coding: [
            {
              system:
                "https://grovealliance.org/fhir/withings/CodeSystem/withings-algorithm",
              code: "ecg-atrial-fibrillation",
            },
          ],
        },
        valueCodeableConcept: {
          coding: [
            {
              system:
                "https://grovealliance.org/fhir/withings/CodeSystem/withings-ecg-classification",
              code: "13",
            },
          ],
        },
      },
    ]);
  });

  test("admits zero and omits a value below the measurement's range", async () => {
    const reasons = async (...measures: number[][]) =>
      (await convertMeasures(...measures)).map(
        ({ omissions }) => omissions[0]?.reason,
      );
    expect(
      await reasons([1, 0, 0], [9, 0, 0], [10, 0, 0], [71, -27_315, -2]),
    ).toEqual([undefined, undefined, undefined]);
    expect(
      await reasons([1, -1, 0], [9, -1, 0], [10, 120, 0], [71, -27_316, -2]),
    ).toEqual(["invalid-value", "invalid-value", "invalid-value"]);
  });

  test.each([
    ["mobile-input.value-outside-domain", [9, -1, 0], [10, 120, 0]],
    ["mobile-input.unclassified", [9, 80, 0], [10, 1, -400]],
  ])("reports %s for a pressure pair", async (diagnostic, ...measures) => {
    const [result] = await convertMeasures(...measures);
    expect(result?.omissions).toEqual([
      { element: "measure-group", reason: "invalid-value", diagnostic },
    ]);
  });

  test.each([
    [{ category: 2 }, "category"],
    [{ category: 3 }, "category"],
    [{ attrib: 1 }, "attrib"],
    [{ attrib: 2 }, undefined],
    [{ attrib: 4 }, undefined],
  ])(
    "converts only real measures of a certain user: %o",
    async (change, element) => {
      const [result] = await convertMeasureGroup(
        { ...group, ...change },
        zone,
        await context(),
      );
      expect(result?.record === undefined).toBe(element !== undefined);
      expect(result?.omissions).toMatchObject(
        element === undefined
          ? []
          : [{ element, diagnostic: "mobile-input.unsupported-source-value" }],
      );
    },
  );

  test.each(["Asia/Kolkata", "US/Pacific", "UTC", "GMT", "EST", "Etc/GMT+8"])(
    "states the zone %s as the payload spells it",
    async (timezone) => {
      const [result] = await convertMeasureGroup(
        group,
        timezone,
        await context(),
      );
      expect(result && observations(result)[0]).toMatchObject({
        _effectiveDateTime: { extension: [{ valueCode: timezone }] },
      });
    },
  );

  test("gives one identity to an identifier read as number or text", async () => {
    const [number] = await convertMeasureGroup(group, zone, await context());
    const [text] = await convertMeasureGroup(
      { ...group, grpid: "4759723856" },
      zone,
      await context(),
    );
    expect(text?.record?.version).toEqual(number?.record?.version);
  });

  test("omits a type stated twice and converts the rest", async () => {
    const results = await convertMeasures(
      [1, 80_000, -3],
      [9, 80, 0],
      [9, 81, 0],
      [10, 120, 0],
      [77, 382, -1],
      [77, 383, -1],
      [174, 3400, -3],
      [174, 3500, -3],
    );
    expect(
      results.map(({ sourceToken, omissions }) => [
        sourceToken,
        ...omissions.map(({ diagnostic }) => diagnostic),
      ]),
    ).toEqual([
      ["getmeas:9+10", "mobile-input.required-component-missing"],
      ["getmeas:1"],
      ["getmeas:77", "mobile-input.required-metadata-missing"],
      ["getmeas:174", "mobile-input.intentionally-unsupported-source-type"],
    ]);
  });

  test("reports the guide's diagnostic of each omission", async () => {
    const results = await convertMeasures(
      [1, -1, 0],
      [9, 80, 0],
      [130, 14, 0],
      [135, 90, 0],
      [139, 1, 0],
      [174, 3400, -3],
      [9999, 1, 0],
    );
    expect(
      results.map(({ sourceToken, omissions }) => [
        sourceToken,
        ...omissions.map(({ diagnostic }) => diagnostic),
      ]),
    ).toEqual([
      ["getmeas:9+10", "mobile-input.required-component-missing"],
      ["getmeas:1", "mobile-input.value-outside-domain"],
      ["getmeas:130", "mobile-input.unsupported-source-value"],
      ["getmeas:135", "mobile-input.required-metadata-missing"],
      ["getmeas:139", "mobile-input.unsupported-source-type"],
      ["getmeas:174", "mobile-input.intentionally-unsupported-source-type"],
      ["getmeas:9999", "mobile-input.unsupported-source-type"],
    ]);
  });

  test("reports what disqualifies a group before its missing measures", async () => {
    const [result] = await convertMeasureGroup(
      { ...group, category: 2, measures: [] },
      zone,
      await context(),
    );
    expect(result?.omissions).toMatchObject([
      { element: "category", reason: "unsupported-value" },
    ]);
  });

  test("reports a group without measures", async () => {
    expect(await convertMeasures()).toEqual([
      {
        id: "4759723856",
        sourceToken: "getmeas",
        omissions: [
          {
            element: "measures",
            reason: "missing-required-evidence",
            diagnostic: "mobile-input.required-metadata-missing",
          },
        ],
      },
    ]);
  });

  test("writes no undefined member, which some databases refuse", async () => {
    const results = await convertMeasures([10, 118, 0], [9, 76, 0], [1, 7, 1]);
    for (const { record } of results) {
      expect(JSON.parse(JSON.stringify(record))).toStrictEqual(record);
    }
  });

  test.each([
    ["grpid", { grpid: 2 ** 53 }],
    ["grpid", { grpid: "007" }],
    ["date", { date: "2026-08-20" }],
    ["measures[0].value", { measures: [{ type: 1, unit: 0 }] }],
    ["recordedAt", { modified: recordedAt.getTime() / 1000 + 1 }],
  ])("refuses a faulty %s", async (path, change) => {
    await expect(
      convertMeasureGroup({ ...group, ...change }, zone, await context()),
    ).rejects.toMatchObject({ code: "invalid-payload", path });
  });

  test("refuses an account that is no complete identifier", async () => {
    await expect(
      convertMeasureGroup(group, zone, {
        ...(await context()),
        account: { system: "withings", value: "1" },
      }),
    ).rejects.toMatchObject({
      code: "invalid-configuration",
      path: "account.system",
    });
  });
});

describe("convertActivity", () => {
  const row = {
    date: "2026-09-06",
    timezone: "America/Santiago",
    deviceid: null,
    brand: 18,
    is_tracker: false,
    steps: 5000,
    distance: 4_820.5,
    calories: null,
  };

  test("converts each stated total over the civil day", async () => {
    const results = await convertActivity(row, {
      ...(await context()),
      importKey: "import-1",
    });
    expect(results.map(({ sourceToken }) => sourceToken)).toEqual([
      "getactivity:steps",
      "getactivity:distance",
    ]);
    expect(results.flatMap(observations)[0]).toMatchObject({
      valueQuantity: { value: 5000, code: "{steps}" },
      effectivePeriod: {
        start: "2026-09-06T01:00:00-03:00",
        end: "2026-09-07T00:00:00-03:00",
        _start: { extension: [{ valueCode: "America/Santiago" }] },
      },
    });
  });

  test("omits a negative step count", async () => {
    const [steps] = await convertActivity(
      { ...row, steps: -1 },
      { ...(await context()), importKey: "import-1" },
    );
    expect(steps?.omissions).toMatchObject([
      { element: "steps", reason: "invalid-value" },
    ]);
  });

  test("reports a row without totals", async () => {
    const results = await convertActivity(
      { ...row, steps: null, distance: null },
      { ...(await context()), importKey: "import-1" },
    );
    expect(results).toMatchObject([
      {
        id: "import-1",
        sourceToken: "getactivity",
        omissions: [{ reason: "missing-required-evidence" }],
      },
    ]);
  });

  test("refuses text for a total and a stale conversion instant", async () => {
    const complete = { ...(await context()), importKey: "import-1" };
    await expect(
      convertActivity({ ...row, steps: "many" }, complete),
    ).rejects.toMatchObject({ code: "invalid-payload", path: "steps" });
    await expect(
      convertActivity(
        { ...row, modified: recordedAt.getTime() / 1000 + 1 },
        complete,
      ),
    ).rejects.toMatchObject({ path: "recordedAt" });
  });

  test("requires the import key", async () => {
    await expect(
      convertActivity(row, { ...(await context()), importKey: "" }),
    ).rejects.toMatchObject({ code: "invalid-payload", path: "importKey" });
  });
});

describe("convertSleepSummary", () => {
  const row = {
    id: 12_345,
    timezone: "Europe/Paris",
    startdate: 1_787_178_000,
    enddate: 1_787_206_800,
    date: "2026-08-20",
    data: {
      deepsleepduration: 5400,
      remsleepduration: 28_801,
      lightsleepduration: null,
      wakeupduration: 1.5,
      hr_average: 52,
      rr_average: 14.8,
    },
  };

  test("converts each stage and average over the session", async () => {
    const results = await convertSleepSummary(row, await context());
    expect(
      results.map(({ sourceToken, omissions }) => [
        sourceToken,
        ...omissions.map(({ reason }) => reason),
      ]),
    ).toEqual([
      ["getsummary:deepsleepduration"],
      ["getsummary:remsleepduration", "invalid-value"],
      ["getsummary:wakeupduration", "invalid-value"],
      ["getsummary:hr_average"],
      ["getsummary:rr_average"],
    ]);
    expect(results.flatMap(observations)).toMatchObject([
      {
        valueQuantity: { value: 90, code: "min" },
        effectivePeriod: {
          _start: { extension: [{ valueCode: "Europe/Paris" }] },
          _end: { extension: [{ valueCode: "Europe/Paris" }] },
        },
        method: { coding: [{ code: "session-total" }] },
      },
      {
        valueQuantity: { value: 52 },
        method: { coding: [{ code: "session-mean" }] },
      },
      {
        valueQuantity: { value: 14.8 },
        method: { coding: [{ code: "session-mean" }] },
      },
    ]);
  });

  test("reports an external source without stages and a negative stage", async () => {
    const converted = async (data: object) =>
      (await convertSleepSummary({ ...row, data }, await context())).map(
        ({ sourceToken, omissions }) => [sourceToken, omissions[0]?.reason],
      );
    expect(
      await converted({ asleepduration: 25_200, deepsleepduration: null }),
    ).toEqual([["getsummary", "missing-required-evidence"]]);
    expect(await converted({ deepsleepduration: -60 })).toEqual([
      ["getsummary:deepsleepduration", "invalid-value"],
    ]);
  });

  test.each([
    ["enddate", { enddate: row.startdate }],
    ["recordedAt", { modified: recordedAt.getTime() / 1000 + 1 }],
  ])("refuses a faulty %s", async (path, change) => {
    await expect(
      convertSleepSummary({ ...row, ...change }, await context()),
    ).rejects.toMatchObject({ code: "invalid-payload", path });
  });
});

describe("convertWorkout", () => {
  const row = {
    id: 12_345,
    category: 498,
    timezone: "America/Los_Angeles",
    attrib: 0,
    startdate: 1_787_234_400,
    enddate: 1_787_237_100,
    date: "2026-08-20",
    data: { calories: 310 },
  };

  test("states the shared activity and the category over the session", async () => {
    const result = await convertWorkout(row, await context());
    expect(result).toMatchObject({
      id: "12345",
      sourceToken: "getworkouts:interval",
      omissions: [],
    });
    expect(observations(result)).toMatchObject([
      {
        effectivePeriod: {
          start: "2026-08-20T07:00:00-07:00",
          end: "2026-08-20T07:45:00-07:00",
          _start: { extension: [{ valueCode: "America/Los_Angeles" }] },
        },
      },
    ]);
  });

  test.each([
    [498, ["running", "498"], undefined],
    // A listed type without a shared activity.
    [456, ["other", "456"], undefined],
    // A type of a later API version.
    [9999, ["other"], "9999"],
  ])("converts the category %i", async (category, codes, text) => {
    const result = await convertWorkout({ ...row, category }, await context());
    const systems = [
      "https://grovealliance.org/fhir/mobile/CodeSystem/grove-workout-activity",
      "https://grovealliance.org/fhir/withings/CodeSystem/withings-workout-category",
    ];
    expect(observations(result)[0]?.valueCodeableConcept).toStrictEqual({
      coding: codes.map((code, index) => ({ system: systems[index], code })),
      ...(text !== undefined && { text }),
    });
  });

  test.each([
    [{ category: 128 }, "category", "unsupported-value"],
    [{ category: null }, "category", "missing-required-evidence"],
    [{ attrib: 1 }, "attrib", "unsupported-value"],
  ])("omits %o", async (change, element, reason) => {
    const result = await convertWorkout({ ...row, ...change }, await context());
    expect(result.record).toBeUndefined();
    expect(result.omissions).toMatchObject([{ element, reason }]);
  });

  test.each([
    ["enddate", { enddate: row.startdate }],
    ["recordedAt", { modified: recordedAt.getTime() / 1000 + 1 }],
  ])("refuses a faulty %s", async (path, change) => {
    await expect(
      convertWorkout({ ...row, ...change }, await context()),
    ).rejects.toMatchObject({ code: "invalid-payload", path });
  });
});

test.each([
  [0, undefined],
  [2, manualEntry],
  [4, manualEntry],
  [5, undefined],
  [7, undefined],
])("states the recording method of attrib %i", async (attrib, method) => {
  const results = await convertMeasureGroup(
    {
      ...group,
      attrib,
      measures: [
        { type: 9, value: 80, unit: 0 },
        { type: 10, value: 120, unit: 0 },
        { type: 11, value: 60, unit: 0 },
      ],
    },
    zone,
    await context(),
  );
  const workout = await convertWorkout(
    {
      id: 1,
      category: 2,
      timezone: zone,
      attrib,
      startdate: 1_787_234_400,
      enddate: 1_787_237_100,
    },
    await context(),
  );
  expect([...results, workout].flatMap(recordingMethods)).toEqual([
    method,
    method,
    method,
  ]);
});
