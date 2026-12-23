//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

interface Moment {
  readonly epochSecond: number;
  /** Leap seconds sort after the preceding second and before the next POSIX second. */
  readonly phase: 0 | 1;
  readonly fraction: string;
}

const FHIR_TIMESTAMP =
  /^(?<prefix>\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:)(?<second>[0-5]\d|60)(?:\.(?<fraction>\d+))?(?<offset>Z|[+-]\d{2}:\d{2})$/u;
const FHIR_PARTIAL_DATE =
  /^(?<year>\d{4})(?:-(?<month>\d{2})(?:-(?<day>\d{2}))?)?$/u;

// A date without a time names a day in some unstated time zone, which lies between UTC-12:00
// and UTC+14:00, so its instants reach from 14 hours before to 12 hours after the UTC day.
const EARLIEST_OFFSET_SECONDS = 14 * 3600;
const LATEST_OFFSET_SECONDS = 12 * 3600;

interface MomentRange {
  readonly earliest: Moment;
  readonly latest: Moment;
  /** Whether the value states a time zone; a date without a time does not. */
  readonly zoned: boolean;
}

/** The earliest and latest instant a FHIR date, dateTime or instant names, a date read in UTC. */
const momentRange = (value: string): MomentRange | undefined => {
  const timestamp = FHIR_TIMESTAMP.exec(value)?.groups;
  if (timestamp !== undefined) {
    const leap = timestamp.second === "60";
    const parsed = Date.parse(
      `${timestamp.prefix}${leap ? "59" : (timestamp.second ?? "")}${timestamp.offset ?? ""}`,
    );
    if (!Number.isFinite(parsed)) return undefined;
    const moment: Moment = {
      epochSecond: parsed / 1000 + (leap ? 1 : 0),
      phase: leap ? 0 : 1,
      fraction: timestamp.fraction ?? "",
    };
    return { earliest: moment, latest: moment, zoned: true };
  }
  const date = FHIR_PARTIAL_DATE.exec(value)?.groups;
  if (date === undefined) return undefined;
  const year = Number(date.year);
  const month = date.month === undefined ? undefined : Number(date.month) - 1;
  const day = date.day === undefined ? undefined : Number(date.day);
  const first = Date.UTC(year, month ?? 0, day ?? 1);
  let next = Date.UTC(year + 1, 0, 1);
  if (day !== undefined) next = Date.UTC(year, month ?? 0, day + 1);
  else if (month !== undefined) next = Date.UTC(year, month + 1, 1);
  if (!Number.isFinite(first)) return undefined;
  return {
    earliest: { epochSecond: first / 1000, phase: 1, fraction: "" },
    // The last instant of the period: everything up to, not including, the next one.
    latest: { epochSecond: next / 1000 - 1, phase: 1, fraction: "9" },
    zoned: false,
  };
};

const shift = (moment: Moment, seconds: number): Moment => ({
  ...moment,
  epochSecond: moment.epochSecond + seconds,
});

const compareFraction = (left: string, right: string): -1 | 0 | 1 => {
  const width = Math.max(left.length, right.length);
  const normalizedLeft = left.padEnd(width, "0");
  const normalizedRight = right.padEnd(width, "0");
  if (normalizedLeft === normalizedRight) return 0;
  return normalizedLeft < normalizedRight ? -1 : 1;
};

const compareMoments = (left: Moment, right: Moment): -1 | 0 | 1 => {
  if (left.epochSecond !== right.epochSecond) {
    return left.epochSecond < right.epochSecond ? -1 : 1;
  }
  if (left.phase !== right.phase) return left.phase < right.phase ? -1 : 1;
  return compareFraction(left.fraction, right.fraction);
};

/**
 * Whether a Period's start can lie at or before its end (per-1).
 *
 * A partial value covers its whole period, inclusive through its end. Two dates compare as
 * calendar ranges; a date against a timestamp is read in any time zone it may mean. A period
 * fails only when every instant `start` can name lies after every instant `end` can name. This matches FHIRPath, where comparing values of different
 * precision is not false. A malformed value gives `true`: the primitive check reports it.
 */
export const isPeriodOrdered = (start: string, end: string): boolean => {
  const first = momentRange(start);
  const last = momentRange(end);
  if (first === undefined || last === undefined) return true;
  // Two dates share whatever zone they are meant in, so they compare as calendar ranges. A date
  // against a timestamp may mean any zone, so it is read in the one most favourable to order.
  const mixed = first.zoned !== last.zoned;
  const earliest =
    mixed && !first.zoned
      ? shift(first.earliest, -EARLIEST_OFFSET_SECONDS)
      : first.earliest;
  const latest =
    mixed && !last.zoned
      ? shift(last.latest, LATEST_OFFSET_SECONDS)
      : last.latest;
  return compareMoments(earliest, latest) <= 0;
};

const FULL_FHIR_DATE = /^(\d{4})-(\d{2})-(\d{2})(?:T|$)/u;

const isLeapYear = (year: number): boolean =>
  year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);

const daysInMonth = (year: number, month: number): number => {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  if ([4, 6, 9, 11].includes(month)) return 30;
  return 31;
};

/**
 * Complements the contract-owned primitive regex with Gregorian calendar validity.
 * Partial FHIR dates have no day to validate and remain valid at this layer.
 */
export const hasValidFhirCalendarDate = (value: string): boolean => {
  const match = FULL_FHIR_DATE.exec(value);
  if (match === null) return true;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return day >= 1 && day <= daysInMonth(year, month);
};
