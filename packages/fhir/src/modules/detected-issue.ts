//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:modules` after changing the generator or a custom module.
//

import type * as R4 from "fhir/r4.js";
import { type ChoiceAlternative, choiceValue } from "../support/choice.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

/** A DetectedIssue, as the functions of this module take it. */
export type DetectedIssue = ReadonlyFhirJson<R4.DetectedIssue>;

/** The value of `DetectedIssue.identified[x]`, one of its alternatives. */
export type Identified =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const identifiedAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "identifiedDateTime", true],
  ["Period", "identifiedPeriod", false],
];

/** When identified */
export const identified = (
  detectedIssue: ReadonlyFhirJson<R4.DetectedIssue>,
): Identified | undefined =>
  choiceValue(detectedIssue, identifiedAlternatives) as Identified | undefined;
