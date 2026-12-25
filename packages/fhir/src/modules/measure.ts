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

/** A Measure, as the functions of this module take it. */
export type Measure = ReadonlyFhirJson<R4.Measure>;

/** The value of `Measure.subject[x]`, one of its alternatives. */
export type Subject =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const subjectAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "subjectCodeableConcept", false],
  ["Reference", "subjectReference", false],
];

/** E.g. Patient, Practitioner, RelatedPerson, Organization, Location, Device */
export const subject = (
  measure: ReadonlyFhirJson<R4.Measure>,
): Subject | undefined =>
  choiceValue(measure, subjectAlternatives) as Subject | undefined;
