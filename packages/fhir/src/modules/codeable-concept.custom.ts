//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { type CodingFilter, matches } from "./coding.custom.js";

type Concept = ReadonlyFhirJson<R4.CodeableConcept>;

/** The concept's text, or else the display of its first coding that has one. */
export const display = (concept: Concept | undefined): string | undefined => {
  if (concept === undefined) return undefined;
  return (
    concept.text ??
    concept.coding?.find((coding) => coding.display !== undefined)?.display
  );
};

/** The display of each concept that has one, in order. */
export const displays = (
  concepts: readonly Concept[] | undefined,
): readonly string[] =>
  (concepts ?? []).flatMap((concept) => {
    const text = display(concept);
    return text === undefined ? [] : [text];
  });

/** The codes of the concept's codings from `system`. */
export const codes = (
  concept: Concept | undefined,
  system: string,
): readonly string[] =>
  (concept?.coding ?? []).flatMap((coding) =>
    coding.system === system && coding.code !== undefined ? [coding.code] : [],
  );

/** Whether one of the concept's codings matches `filter`; see `Coding.matches` for partial filters. */
export const contains = (
  concept: Concept | undefined,
  filter: CodingFilter,
): boolean => (concept?.coding ?? []).some((coding) => matches(coding, filter));
