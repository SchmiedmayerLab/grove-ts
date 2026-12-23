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

/** An ActivityDefinition, as the functions of this module take it. */
export type ActivityDefinition = ReadonlyFhirJson<R4.ActivityDefinition>;

/** The value of `ActivityDefinition.subject[x]`, one of its alternatives. */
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

/** Type of individual the activity definition is intended for */
export const subject = (
  activityDefinition: ReadonlyFhirJson<R4.ActivityDefinition>,
): Subject | undefined =>
  choiceValue(activityDefinition, subjectAlternatives) as Subject | undefined;

/** The value of `ActivityDefinition.timing[x]`, one of its alternatives. */
export type Timing =
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "Duration";
      readonly value: ReadonlyFhirJson<R4.Duration>;
    };

const timingAlternatives: readonly ChoiceAlternative[] = [
  ["Timing", "timingTiming", false],
  ["dateTime", "timingDateTime", true],
  ["Age", "timingAge", false],
  ["Period", "timingPeriod", false],
  ["Range", "timingRange", false],
  ["Duration", "timingDuration", false],
];

/** When activity is to occur */
export const timing = (
  activityDefinition: ReadonlyFhirJson<R4.ActivityDefinition>,
): Timing | undefined =>
  choiceValue(activityDefinition, timingAlternatives) as Timing | undefined;

/** The value of `ActivityDefinition.product[x]`, one of its alternatives. */
export type Product =
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const productAlternatives: readonly ChoiceAlternative[] = [
  ["Reference", "productReference", false],
  ["CodeableConcept", "productCodeableConcept", false],
];

/** What's administered/supplied */
export const product = (
  activityDefinition: ReadonlyFhirJson<R4.ActivityDefinition>,
): Product | undefined =>
  choiceValue(activityDefinition, productAlternatives) as Product | undefined;
