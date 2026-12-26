//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import { ConversionError, requireText } from "../exchange/error.js";
import { dateTimeAt } from "../exchange/instant.js";
import { timeZoneNames } from "./time-zones.generated.js";

const DAY = 86_400_000;

/**
 * Whether the IANA database has a name in this spelling. Intl itself also takes an offset, any
 * case, and names such as `PST`. Its own list covers zones newer than the generated names.
 */
const isTimeZoneName = (name: string): boolean =>
  timeZoneNames.has(name) || Intl.supportedValuesOf("timeZone").includes(name);

type Effective = Pick<
  R4.Observation,
  "_effectiveDateTime" | "effectiveDateTime" | "effectivePeriod"
>;

/** A time zone and the member that stated it. */
export class Zone {
  readonly name: string;
  readonly #formatter: Intl.DateTimeFormat;
  readonly #path: string;

  constructor(name: unknown, path: string) {
    this.name = requireText("invalid-payload", path, name);
    this.#path = path;
    try {
      if (!isTimeZoneName(this.name)) throw new RangeError();
      this.#formatter = new Intl.DateTimeFormat("en-US", {
        calendar: "gregory",
        day: "numeric",
        hour: "numeric",
        hourCycle: "h23",
        minute: "numeric",
        month: "numeric",
        numberingSystem: "latn",
        second: "numeric",
        timeZone: this.name,
        year: "numeric",
      });
    } catch {
      throw new ConversionError(
        "invalid-payload",
        path,
        "must name an IANA time zone.",
      );
    }
  }

  /** The wall time at an instant, as if it were UTC. */
  #wall(epoch: number): number {
    const parts = Object.fromEntries(
      this.#formatter
        .formatToParts(epoch)
        .map(({ type, value }) => [type, Number(value)]),
    );
    const { year = 0, month = 1, day = 1 } = parts;
    const { hour = 0, minute = 0, second = 0 } = parts;
    // Date.UTC reads the years 0 to 99 as 1900 to 1999.
    const date = new Date(0);
    date.setUTCFullYear(year, month - 1, day);
    return date.setUTCHours(hour, minute, second);
  }

  /** The offset at an instant in whole minutes, truncated toward zero. */
  offset(epoch: number): number {
    const seconds = Math.floor(epoch / 1000) * 1000;
    return Math.trunc((this.#wall(seconds) - seconds) / 60_000);
  }

  /** The first instant with this wall time, or `undefined` where the clock skips it. */
  #instant(wall: number): number | undefined {
    return [wall - DAY, wall + DAY]
      .map((near) => wall - (this.#wall(near) - near))
      .filter((candidate) => this.#wall(candidate) === wall)
      .toSorted((left, right) => left - right)[0];
  }

  /** The first instant of a date, also where the clock skips midnight. */
  #startOfDate(midnight: number): number {
    const exact = this.#instant(midnight);
    if (exact !== undefined) return exact;
    let before = midnight - DAY;
    let after = midnight + DAY;
    while (after - before > 1000) {
      const middle = before + Math.trunc((after - before) / 2000) * 1000;
      if (this.#wall(middle) < midnight) before = middle;
      else after = middle;
    }
    return after;
  }

  /**
   * The civil day of an ISO date, from the first instant of the date to that of the next.
   *
   * With `hour`, the day runs between that wall time on both dates instead, and is refused where
   * the clock skips it.
   */
  day(date: string, path: string, hour?: number): [start: number, end: number] {
    const midnight = Date.parse(`${date}T00:00:00Z`);
    const refuse = (problem: string): never => {
      throw new ConversionError("invalid-payload", path, problem);
    };
    if (
      !/^\d{4}-\d{2}-\d{2}$/u.test(date) ||
      Number.isNaN(midnight) ||
      new Date(midnight).toISOString().slice(0, 10) !== date
    ) {
      return refuse("must be an existing date.");
    }
    const boundary = (at: number): number =>
      hour === undefined
        ? this.#startOfDate(at)
        : (this.#instant(at + hour * 3_600_000) ??
          refuse(`has no ${hour}:00 in ${this.#path}.`));
    const start = boundary(midnight);
    // Local mean time, before a place had a zone, has an offset FHIR cannot state.
    if ((this.#wall(start) - start) % 60_000 !== 0) {
      return refuse(`has no offset in whole minutes in ${this.#path}.`);
    }
    if (this.#wall(start) >= midnight + DAY) {
      return refuse(`does not exist in ${this.#path}.`);
    }
    return [start, boundary(midnight + DAY)];
  }

  dateTime(epoch: number): string {
    return dateTimeAt(epoch, this.offset(epoch));
  }
}

/** An instant in the zone its source names, which travels with it. */
export const instantIn = (zone: Zone, epoch: number): Effective => ({
  effectiveDateTime: zone.dateTime(epoch),
  _effectiveDateTime: zoneElement(zone),
});

/** A period in a zone; `named` states the zone, which only a source that names it allows. */
export const periodIn = (
  zone: Zone,
  [start, end]: readonly [start: number, end: number],
  named: boolean,
): Effective => ({
  effectivePeriod: {
    start: zone.dateTime(start),
    end: zone.dateTime(end),
    ...(named && { _start: zoneElement(zone), _end: zoneElement(zone) }),
  },
});

const zoneElement = ({ name }: Zone): R4.Element => ({
  extension: [
    {
      url: "http://hl7.org/fhir/StructureDefinition/timezone",
      valueCode: name,
    },
  ],
});
