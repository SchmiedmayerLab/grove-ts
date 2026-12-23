//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { periodBounds } from "./date-time.custom.js";

type PeriodJson = ReadonlyFhirJson<R4.Period>;

/** The period's first instant, when it has a well-formed start. */
export const start = (period: PeriodJson | undefined): Date | undefined =>
  period === undefined ? undefined : (periodBounds(period)?.start ?? undefined);

/** The period's last instant; a partial end date ends with its last millisecond. */
export const end = (period: PeriodJson | undefined): Date | undefined =>
  period === undefined ? undefined : (periodBounds(period)?.end ?? undefined);

/** The period as milliseconds, open sides unbounded, or `undefined` when a side is malformed. */
const millis = (
  period: PeriodJson | undefined,
): { readonly from: number; readonly to: number } | undefined => {
  if (period === undefined) {
    return { from: Number.NEGATIVE_INFINITY, to: Number.POSITIVE_INFINITY };
  }
  const bounds = periodBounds(period);
  if (bounds === undefined) return undefined;
  return {
    from: bounds.start?.getTime() ?? Number.NEGATIVE_INFINITY,
    to: bounds.end?.getTime() ?? Number.POSITIVE_INFINITY,
  };
};

/**
 * Whether `at` lies in the period. An absent period or side is unbounded, so no period is always
 * active; a malformed side makes the period inactive.
 */
export const isActive = (
  period: PeriodJson | undefined,
  at: Date = new Date(),
): boolean => {
  const bounds = millis(period);
  return (
    bounds !== undefined &&
    bounds.from <= at.getTime() &&
    at.getTime() <= bounds.to
  );
};

/**
 * Whether two periods share an instant. An absent side is unbounded, but an absent period
 * overlaps nothing, as in 0.1, and neither does one with a malformed side.
 */
export const overlaps = (
  left: PeriodJson | undefined,
  right: PeriodJson | undefined,
): boolean => {
  if (left === undefined || right === undefined) return false;
  const first = millis(left);
  const second = millis(right);
  return (
    first !== undefined &&
    second !== undefined &&
    first.from <= second.to &&
    second.from <= first.to
  );
};

/**
 * The period's length in milliseconds, through the last millisecond of a partial end date, or
 * `undefined` when a side is open or malformed or the end lies before the start.
 */
export const duration = (
  period: PeriodJson | undefined,
): number | undefined => {
  const bounds = period === undefined ? undefined : periodBounds(period);
  const first = bounds?.start ?? undefined;
  const last = bounds?.end ?? undefined;
  if (first === undefined || last === undefined) return undefined;
  const length = last.getTime() - first.getTime();
  return length < 0 ? undefined : length;
};
