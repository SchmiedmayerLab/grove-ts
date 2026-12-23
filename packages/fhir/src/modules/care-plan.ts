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

/** A CarePlan, as the functions of this module take it. */
export type CarePlan = ReadonlyFhirJson<R4.CarePlan>;

/** The value of `CarePlan.activity.detail.scheduled[x]`, one of its alternatives. */
export type ActivityDetailScheduled =
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const activityDetailScheduledAlternatives: readonly ChoiceAlternative[] = [
  ["Timing", "scheduledTiming", false],
  ["Period", "scheduledPeriod", false],
  ["string", "scheduledString", true],
];

/** When activity is to occur */
export const activityDetailScheduled = (
  carePlanActivityDetail: ReadonlyFhirJson<R4.CarePlanActivityDetail>,
): ActivityDetailScheduled | undefined =>
  choiceValue(carePlanActivityDetail, activityDetailScheduledAlternatives) as
    | ActivityDetailScheduled
    | undefined;

/** The value of `CarePlan.activity.detail.product[x]`, one of its alternatives. */
export type ActivityDetailProduct =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const activityDetailProductAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "productCodeableConcept", false],
  ["Reference", "productReference", false],
];

/** What is to be administered/supplied */
export const activityDetailProduct = (
  carePlanActivityDetail: ReadonlyFhirJson<R4.CarePlanActivityDetail>,
): ActivityDetailProduct | undefined =>
  choiceValue(carePlanActivityDetail, activityDetailProductAlternatives) as
    | ActivityDetailProduct
    | undefined;
