//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

/** The parts of a Coding to match; an absent part matches any value. */
export interface CodingFilter {
  readonly system?: string;
  readonly code?: string;
  readonly version?: string;
}

/** Whether `coding` has every part `filter` states; a filter that states no part matches nothing. */
export const matches = (
  coding: ReadonlyFhirJson<R4.Coding> | undefined,
  filter: CodingFilter,
): boolean => {
  if (coding === undefined) return false;
  if (
    filter.system === undefined &&
    filter.code === undefined &&
    filter.version === undefined
  ) {
    return false;
  }
  return (
    (filter.system === undefined || coding.system === filter.system) &&
    (filter.code === undefined || coding.code === filter.code) &&
    (filter.version === undefined || coding.version === filter.version)
  );
};

/** The first coding from `system`. */
export const bySystem = (
  codings: ReadonlyArray<ReadonlyFhirJson<R4.Coding>> | undefined,
  system: string,
): ReadonlyFhirJson<R4.Coding> | undefined =>
  codings?.find((coding) => coding.system === system);
