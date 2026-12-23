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
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/u;
const PARTIAL_DATE = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/u;

interface Precise {
  readonly start: Date;
  readonly end: Date;
}

const range = (value: string): Precise | undefined => {
  if (TIMESTAMP.test(value)) {
    const instant = new Date(value);
    return Number.isNaN(instant.getTime())
      ? undefined
      : { start: instant, end: instant };
  }
  const match = PARTIAL_DATE.exec(value);
  if (match === null) return undefined;
  const year = Number(match[1]);
  const month = match[2] === undefined ? undefined : Number(match[2]) - 1;
  const day = match[3] === undefined ? undefined : Number(match[3]);
  // A date names a day on the calendar, not an instant, so it starts at local midnight.
  const start = new Date(year, month ?? 0, day ?? 1);
  if (
    start.getFullYear() !== year ||
    (month !== undefined && start.getMonth() !== month) ||
    (day !== undefined && start.getDate() !== day)
  ) {
    return undefined;
  }
  let next = new Date(year + 1, 0, 1);
  if (day !== undefined) next = new Date(year, month ?? 0, day + 1);
  else if (month !== undefined) next = new Date(year, month + 1, 1);
  return { start, end: new Date(next.getTime() - 1) };
};

/**
 * A FHIR `date`, `dateTime` or `instant` as a Date.
 *
 * A timestamp becomes the instant it names. A date, also a partial one such as `2024` or
 * `2024-05`, becomes local midnight of its first day, so a birth date stays on its calendar day
 * in every time zone. A malformed value gives `undefined`.
 */
export const toDate = (value: string | undefined): Date | undefined =>
  value === undefined ? undefined : range(value)?.start;

/** A choice value as the generated accessors return it, or a plain temporal value. */
export type Temporal =
  | { readonly type: string; readonly value?: unknown }
  | undefined;

const bounds = (choice: Temporal): Precise | undefined => {
  if (choice === undefined) return undefined;
  const { type, value } = choice;
  if (
    (type === "date" || type === "dateTime" || type === "instant") &&
    typeof value === "string"
  ) {
    return range(value);
  }
  if (type === "Period" && typeof value === "object" && value !== null) {
    const period = value as ReadonlyFhirJson<R4.Period>;
    const start =
      period.start === undefined ? undefined : range(period.start)?.start;
    const end = period.end === undefined ? undefined : range(period.end)?.end;
    if (start === undefined && end === undefined) return undefined;
    return {
      start: start ?? new Date(Number.NaN),
      end: end ?? new Date(Number.NaN),
    };
  }
  return undefined;
};

const valid = (date: Date | undefined): Date | undefined =>
  date === undefined || Number.isNaN(date.getTime()) ? undefined : date;

/** The first instant of a temporal choice value: a date, dateTime, instant or Period. */
export const start = (choice: Temporal): Date | undefined =>
  valid(bounds(choice)?.start);

/** The last instant of a temporal choice value; a partial date ends with its last millisecond. */
export const end = (choice: Temporal): Date | undefined =>
  valid(bounds(choice)?.end);
