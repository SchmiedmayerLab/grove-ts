//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  convertActivity,
  convertGroup,
  convertMeasureGroups,
  convertSleepSummary,
} from "../../src/providers/withings.js";
import { Zone } from "../../src/providers/zone.js";
import { account, observations, producer, recordedAt } from "./support.js";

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
const body = (...groups: object[]) => ({
  updatetime: 1_787_245_201,
  timezone: "America/Los_Angeles",
  measuregrps: groups,
});
const convertMeasures = async (...measures: number[][]) =>
  convertMeasureGroups(
    body({
      ...group,
      measures: measures.map(([type, value, unit]) => ({ type, value, unit })),
    }),
    await context(),
  );

describe("convertMeasureGroups", () => {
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
      [130, 1, 0],
      [135, 90, 0],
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
      [
        "getmeas:130",
        false,
        "measure.value*10^unit: missing-required-evidence",
      ],
      [
        "getmeas:135",
        false,
        "measure.value*10^unit: missing-required-evidence",
      ],
      ["getmeas:174", false, "measure.value*10^unit: not-admitted"],
      [
        "getmeas:196",
        false,
        "measure.value*10^unit: missing-required-evidence",
      ],
      ["getmeas:229", false, "measure.value*10^unit: not-admitted"],
    ]);
  });

  test.each([
    [{ category: 2 }, "category"],
    [{ attrib: 1 }, "attrib"],
    [{ attrib: 2 }, undefined],
    [{ attrib: 4 }, undefined],
  ])(
    "converts only real measures of a certain user: %o",
    async (change, element) => {
      const [result] = await convertMeasureGroups(
        body({ ...group, ...change }),
        await context(),
      );
      expect(result?.record === undefined).toBe(element !== undefined);
      expect(result?.omissions).toEqual(
        element === undefined ? [] : [{ element, reason: "not-admitted" }],
      );
    },
  );

  test.each(["Asia/Kolkata", "US/Pacific", "UTC"])(
    "states the zone %s as the payload spells it",
    async (timezone) => {
      const [result] = await convertMeasureGroups(
        { ...body(group), timezone },
        await context(),
      );
      expect(result && observations(result)[0]).toMatchObject({
        _effectiveDateTime: { extension: [{ valueCode: timezone }] },
      });
    },
  );

  test("gives one identity to an identifier read as number or text", async () => {
    const [number, text] = await convertMeasureGroups(
      body(group, { ...group, grpid: "4759723856" }),
      await context(),
    );
    expect(text?.record?.version).toEqual(number?.record?.version);
  });

  test("writes no undefined member, which some databases refuse", async () => {
    const results = await convertMeasures([10, 118, 0], [9, 76, 0], [1, 7, 1]);
    for (const { record } of results) {
      expect(JSON.parse(JSON.stringify(record))).toStrictEqual(record);
    }
  });

  test.each([
    ["measuregrps[0].grpid", { grpid: 2 ** 53 }],
    ["measuregrps[0].date", { date: "2026-08-20" }],
    [
      "measuregrps[0].measures",
      { measures: [...group.measures, ...group.measures] },
    ],
    ["measuregrps[0].measures[0].value", { measures: [{ type: 1, unit: 0 }] }],
    ["recordedAt", { modified: recordedAt.getTime() / 1000 + 1 }],
  ])("refuses a faulty %s", async (path, change) => {
    await expect(
      convertMeasureGroups(body({ ...group, ...change }), await context()),
    ).rejects.toMatchObject({ code: "invalid-payload", path });
  });

  test("refuses an account that is no complete identifier", async () => {
    await expect(
      convertMeasureGroups(body(group), {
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

  test("omits a fraction of a step", async () => {
    const [steps] = await convertActivity(
      { ...row, steps: 1.5 },
      { ...(await context()), importKey: "import-1" },
    );
    expect(steps?.omissions).toEqual([
      { element: "steps", reason: "invalid-value" },
    ]);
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

  test("converts nothing from an external source without stages", async () => {
    expect(
      await convertSleepSummary(
        { ...row, data: { asleepduration: 25_200, deepsleepduration: null } },
        await context(),
      ),
    ).toEqual([]);
  });

  test("refuses a session that does not end after its start", async () => {
    await expect(
      convertSleepSummary({ ...row, enddate: row.startdate }, await context()),
    ).rejects.toMatchObject({ code: "invalid-payload", path: "enddate" });
  });
});

test("converts a group with an instant no payload can state", async () => {
  const [result] = await convertGroup(
    {
      id: "heart-rate",
      epoch: Date.parse("2026-08-20T08:30:00.251-07:00"),
      measures: [{ type: 11, value: 72, unit: 0 }],
    },
    new Zone("America/Los_Angeles", "timezone"),
    await context(),
  );
  expect(result && observations(result)[0]?.effectiveDateTime).toBe(
    "2026-08-20T08:30:00.251-07:00",
  );
});
