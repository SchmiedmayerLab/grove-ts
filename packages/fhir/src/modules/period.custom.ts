//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { end as endOf, start as startOf } from "./date-time.custom.js";

type PeriodJson = ReadonlyFhirJson<R4.Period>;

/** The period's first instant. */
export const start = (period: PeriodJson | undefined): Date | undefined =>
  period === undefined ? undefined : startOf({ type: "Period", value: period });

/** The period's last instant; a partial end date ends with its last millisecond. */
export const end = (period: PeriodJson | undefined): Date | undefined =>
  period === undefined ? undefined : endOf({ type: "Period", value: period });

/** Whether `at` lies in the period; an open side is unbounded, and no period is never active. */
export const isActive = (
  period: PeriodJson | undefined,
  at: Date = new Date(),
): boolean => {
  if (period === undefined) return false;
  const first = start(period);
  const last = end(period);
  if (first === undefined && last === undefined) return false;
  return (
    (first === undefined || first.getTime() <= at.getTime()) &&
    (last === undefined || at.getTime() <= last.getTime())
  );
};

/** Whether two periods share an instant; open sides are unbounded. */
export const overlaps = (
  left: PeriodJson | undefined,
  right: PeriodJson | undefined,
): boolean => {
  if (left === undefined || right === undefined) return false;
  const leftStart = start(left)?.getTime() ?? Number.NEGATIVE_INFINITY;
  const leftEnd = end(left)?.getTime() ?? Number.POSITIVE_INFINITY;
  const rightStart = start(right)?.getTime() ?? Number.NEGATIVE_INFINITY;
  const rightEnd = end(right)?.getTime() ?? Number.POSITIVE_INFINITY;
  return leftStart <= rightEnd && rightStart <= leftEnd;
};

/** The period's length in milliseconds, when both sides are present. */
export const duration = (
  period: PeriodJson | undefined,
): number | undefined => {
  const first = start(period);
  const last = end(period);
  return first === undefined || last === undefined
    ? undefined
    : last.getTime() - first.getTime();
};
