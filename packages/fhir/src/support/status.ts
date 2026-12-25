//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

/**
 * Whether a status concept carries one of `codes` from `system`: `undefined` when the concept
 * is absent or has no coding from `system`, so an uninterpretable status is not read as false.
 */
export const hasStatus = (
  concept: ReadonlyFhirJson<R4.CodeableConcept> | undefined,
  system: string,
  codes: readonly string[],
): boolean | undefined => {
  const coded = (concept?.coding ?? []).filter(
    (coding) => coding.system === system && coding.code !== undefined,
  );
  if (coded.length === 0) return undefined;
  return coded.some((coding) => codes.includes(coding.code ?? ""));
};
