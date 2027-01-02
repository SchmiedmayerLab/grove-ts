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

/** A DataRequirement, as the functions of this module take it. */
export type DataRequirement = ReadonlyFhirJson<R4.DataRequirement>;

/** The value of `DataRequirement.subject[x]`, one of its alternatives. */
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
  dataRequirement: ReadonlyFhirJson<R4.DataRequirement>,
): Subject | undefined =>
  choiceValue(dataRequirement, subjectAlternatives) as Subject | undefined;

/** The value of `DataRequirement.dateFilter.value[x]`, one of its alternatives. */
export type DateFilterValue =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | {
      readonly type: "Duration";
      readonly value: ReadonlyFhirJson<R4.Duration>;
    };

const dateFilterValueAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "valueDateTime", true],
  ["Period", "valuePeriod", false],
  ["Duration", "valueDuration", false],
];

/** The value of the filter, as a Period, DateTime, or Duration value */
export const dateFilterValue = (
  dataRequirementDateFilter: ReadonlyFhirJson<R4.DataRequirementDateFilter>,
): DateFilterValue | undefined =>
  choiceValue(dataRequirementDateFilter, dateFilterValueAlternatives) as
    | DateFilterValue
    | undefined;
