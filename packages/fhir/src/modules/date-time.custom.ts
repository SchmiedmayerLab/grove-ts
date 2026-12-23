//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

const TIMESTAMP =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::(?:[0-5]\d|60)(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/u;
const PARTIAL_DATE = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/u;

/** The first and last instant a FHIR date, dateTime or instant names. */
export interface Range {
  readonly start: Date;
  readonly end: Date;
}

/** Local midnight of a calendar day, also for years below 100, which `new Date` maps to 19xx. */
const localDay = (year: number, month: number, day: number): Date => {
  const date = new Date(0);
  date.setFullYear(year, month, day);
  date.setHours(0, 0, 0, 0);
  return date;
};

const timestampRange = (value: string): Range | undefined => {
  // A leap second is read as the last millisecond of the minute it ends.
  const leap = /:60(?=[.Z+-])/u.test(value);
  const parsed = new Date(
    leap ? value.replace(/:60(\.\d+)?(?=[Z+-])/u, ":59.999") : value,
  );
  return Number.isNaN(parsed.getTime())
    ? undefined
    : { start: parsed, end: parsed };
};

/**
 * The instants a FHIR `date`, `dateTime` or `instant` covers.
 *
 * A timestamp covers the instant it names. A date, also a partial one such as `2024` or
 * `2024-05`, covers its calendar days from local midnight to the last millisecond, so a birth
 * date stays on its calendar day in every time zone. A malformed value gives `undefined`.
 */
export const range = (value: string | undefined): Range | undefined => {
  if (value === undefined) return undefined;
  if (TIMESTAMP.test(value)) return timestampRange(value);
  const match = PARTIAL_DATE.exec(value);
  if (match === null) return undefined;
  const year = Number(match[1]);
  const month = match[2] === undefined ? undefined : Number(match[2]) - 1;
  const day = match[3] === undefined ? undefined : Number(match[3]);
  const start = localDay(year, month ?? 0, day ?? 1);
  if (
    start.getFullYear() !== year ||
    (month !== undefined && start.getMonth() !== month) ||
    (day !== undefined && start.getDate() !== day)
  ) {
    return undefined;
  }
  let next = localDay(year + 1, 0, 1);
  if (day !== undefined) next = localDay(year, month ?? 0, day + 1);
  else if (month !== undefined) next = localDay(year, month + 1, 1);
  return { start, end: new Date(next.getTime() - 1) };
};

/** A FHIR `date`, `dateTime` or `instant` as the first instant it covers. */
export const toDate = (value: string | undefined): Date | undefined =>
  range(value)?.start;

/** A choice value as the generated accessors return it. */
export type Temporal =
  | { readonly type: string; readonly value?: unknown }
  | undefined;

/** The bounds of a choice value; `null` marks an open side of a Period. */
interface Bounds {
  readonly start: Date | null;
  readonly end: Date | null;
}

const bounds = (choice: Temporal): Bounds | undefined => {
  if (choice === undefined) return undefined;
  const { type, value } = choice;
  if (
    (type === "date" || type === "dateTime" || type === "instant") &&
    typeof value === "string"
  ) {
    return range(value);
  }
  if (type !== "Period" || typeof value !== "object" || value === null) {
    return undefined;
  }
  const period = value as ReadonlyFhirJson<R4.Period>;
  const first = period.start === undefined ? null : range(period.start)?.start;
  const last = period.end === undefined ? null : range(period.end)?.end;
  // A malformed side is not an open one.
  if (first === undefined || last === undefined) return undefined;
  return { start: first, end: last };
};

/** The first instant of a date, dateTime, instant or Period choice value, if it has one. */
export const start = (choice: Temporal): Date | undefined =>
  bounds(choice)?.start ?? undefined;

/** The last instant of a temporal choice value; a partial date ends with its last millisecond. */
export const end = (choice: Temporal): Date | undefined =>
  bounds(choice)?.end ?? undefined;

/**
 * The bounds of a Period, with `null` for an open side, or `undefined` when a side is malformed.
 * The functions of `Period` build on this.
 */
export const periodBounds = (
  period: ReadonlyFhirJson<R4.Period>,
): Bounds | undefined => bounds({ type: "Period", value: period });
