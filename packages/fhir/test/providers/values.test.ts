//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  decimal,
  duration,
  jsonNumber,
  nearestDouble,
  scale,
} from "../../src/providers/decimal.js";
import { timeZoneNames } from "../../src/providers/time-zones.generated.js";
import { Zone } from "../../src/providers/zone.js";

const scaled = (value: number | string, power: number): number | undefined => {
  const read = decimal(value);
  const moved = read && scale(read, power);
  return moved && jsonNumber(moved);
};

describe("decimals", () => {
  test.each([
    [72_501, -3, 72.501],
    [175, 0, 175],
    [1.7, 2, 170],
    [-385, -1, -38.5],
    [5, 3, 5000],
    ["1250", -3, 1.25],
    [100, -2, 1],
    [0, 5, 0],
    [0.1, 0, 0.1],
    [1e21, -21, 1],
  ])("scales %s by 10^%s to %s", (value, power, expected) => {
    expect(scaled(value, power)).toBe(expected);
  });

  test.each([
    ["more digits than a double keeps", "90071992547409931", -1],
    ["an exponent form below 1e-6", 1, -7],
    ["an exponent form from 1e21", 1, 21],
    ["a power out of bounds", 1, 1_000_000_000],
    ["text that is no number", "1,5", 0],
    ["a value that is not finite", Number.NaN, 0],
  ])("does not state %s", (_name, value, power) => {
    expect(scaled(value, power)).toBeUndefined();
  });

  // The guide's `percentScalingVectors`, whose procedure also scales the doubles of a provider.
  test.each([
    ["0", "0"],
    ["0.0000001", "0.00001"],
    ["0.0007", "0.07"],
    ["0.07", "7"],
    ["0.14", "14"],
    ["0.235", "23.5"],
    ["0.28", "28"],
    ["0.282", "28.2"],
    ["0.29", "29"],
    ["0.49543508709194095", "49.54350870919409"],
    ["0.5000076293945312", "50.00076293945312"],
    ["0.55", "55"],
    ["0.56", "56"],
    ["0.57", "57"],
    ["0.58", "58"],
    ["0.98", "98"],
    ["1", "100"],
  ])("scales the double %s by one rounding to %s", (fraction, percent) => {
    const read = decimal(Number(fraction));
    const shifted = read && scale(read, 2);
    const rounded = shifted && nearestDouble(shifted);
    expect(String(rounded && jsonNumber(rounded))).toBe(percent);
  });

  // The guide's `scalingVectors` of the Google Health weight, in grams and kilograms.
  test.each([
    ["72501", "72.501"],
    ["36468.826548000005", "36.468826548"],
    ["36695.622733000004", "36.69562273300001"],
    ["37239.933576999996", "37.239933576999995"],
    ["36287.38960080283", "36.28738960080283"],
  ])("scales the weight %s by one rounding to %s", (grams, kilograms) => {
    const read = decimal(Number(grams));
    const shifted = read && scale(read, -3);
    const rounded = shifted && nearestDouble(shifted);
    expect(String(rounded && jsonNumber(rounded))).toBe(kilograms);
  });

  test("writes the shortest decimal of a double between two", () => {
    expect(decimal(0.5 + 2 ** -17)).toEqual(decimal("0.5000076293945312"));
  });

  test("rounds durations half to even at four places", () => {
    const read = (seconds: number, divisor: 60 | 3600, fits = true) => {
      const value = duration(seconds, divisor, fits);
      return value && jsonNumber(value);
    };
    expect(read(25_230, 3600)).toBe(7.0083);
    expect(read(14_430, 60)).toBe(240.5);
    expect(read(0, 60)).toBe(0);
    expect(read(1.5, 60)).toBeUndefined();
    expect(read(-60, 60)).toBeUndefined();
    expect(read(60, 60, false)).toBeUndefined();
  });
});

describe("zones", () => {
  const day = (zone: string, date: string, hour?: number) => {
    const read = new Zone(zone, "timeZone");
    return read.day(date, "day", hour).map((at) => read.dateTime(at));
  };

  test.each([
    ["UTC", "2026-08-20", "2026-08-20T00:00:00Z", "2026-08-21T00:00:00Z"],
    // 23 and 25 hours.
    [
      "America/Los_Angeles",
      "2026-03-08",
      "2026-03-08T00:00:00-08:00",
      "2026-03-09T00:00:00-07:00",
    ],
    [
      "America/Los_Angeles",
      "2026-11-01",
      "2026-11-01T00:00:00-07:00",
      "2026-11-02T00:00:00-08:00",
    ],
    // The clock skips midnight.
    [
      "America/Santiago",
      "2026-09-06",
      "2026-09-06T01:00:00-03:00",
      "2026-09-07T00:00:00-03:00",
    ],
    [
      "Africa/Cairo",
      "2026-04-24",
      "2026-04-24T01:00:00+03:00",
      "2026-04-25T00:00:00+03:00",
    ],
    // Midnight occurs twice.
    [
      "America/Havana",
      "2025-11-02",
      "2025-11-02T00:00:00-04:00",
      "2025-11-03T00:00:00-05:00",
    ],
    [
      "Asia/Kolkata",
      "2026-08-20",
      "2026-08-20T00:00:00+05:30",
      "2026-08-21T00:00:00+05:30",
    ],
  ])("runs a day in %s on %s", (zone, date, start, end) => {
    expect(day(zone, date)).toEqual([start, end]);
  });

  test("reads the first century as itself", () => {
    expect(day("UTC", "0099-12-31")).toEqual([
      "0099-12-31T00:00:00Z",
      "0100-01-01T00:00:00Z",
    ]);
  });

  test("runs an activity day from 04:00 to 04:00", () => {
    expect(day("America/Los_Angeles", "2026-03-07", 4)).toEqual([
      "2026-03-07T04:00:00-08:00",
      "2026-03-08T04:00:00-07:00",
    ]);
  });

  test("refuses a skipped boundary, but not a skipped midnight", () => {
    expect(() => day("America/Los_Angeles", "2026-03-08", 2)).toThrow(
      "day has no 2:00 in timeZone.",
    );
  });

  test.each([
    ["America/Los_Angeles", "2026-02-30", "day"],
    ["America/Los_Angeles", "2026-8-2", "day"],
    // Samoa had no 30 December 2011.
    ["Pacific/Apia", "2011-12-30", "day"],
    // Local mean time, 7:52:58 behind UTC.
    ["America/Los_Angeles", "0050-01-01", "day"],
    ["+02:00", "2026-08-20", "timeZone"],
    ["Mars/Olympus", "2026-08-20", "timeZone"],
    // Some runtimes accept these spellings.
    ["IST", "2026-08-20", "timeZone"],
    ["PST", "2026-08-20", "timeZone"],
    ["SystemV/PST8PDT", "2026-08-20", "timeZone"],
    ["Systemv/PST8PDT", "2026-08-20", "timeZone"],
    ["US/Pacific-New", "2026-08-20", "timeZone"],
    ["utc", "2026-08-20", "timeZone"],
    ["Utc", "2026-08-20", "timeZone"],
    ["US/pacific", "2026-08-20", "timeZone"],
    ["AMERICA/LOS_ANGELES", "2026-08-20", "timeZone"],
    ["Asia/KOLKATA", "2026-08-20", "timeZone"],
    ["America/Los_angeles", "2026-08-20", "timeZone"],
    ["America/Buenos_aires", "2026-08-20", "timeZone"],
    ["US/PAcific", "2026-08-20", "timeZone"],
    ["Etc/Utc", "2026-08-20", "timeZone"],
  ])("refuses %s on %s", (zone, date, path) => {
    expect(() => day(zone, date)).toThrow(
      expect.objectContaining({ code: "invalid-payload", path }),
    );
  });

  test("accepts every name of the IANA release", () => {
    expect(timeZoneNames.size).toBeGreaterThan(500);
    for (const name of timeZoneNames) {
      expect(new Zone(name, "timeZone").name).toBe(name);
    }
  });

  test("accepts a zone the runtime lists and the IANA release lacks", () => {
    // Stands in for a zone newer than the release: Intl takes PST, and here also lists it.
    const list = vi.spyOn(Intl, "supportedValuesOf").mockReturnValue(["PST"]);
    expect(new Zone("PST", "timeZone").name).toBe("PST");
    list.mockRestore();
    expect(() => new Zone("PST", "timeZone")).toThrow();
  });
});
