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

/** A ChargeItem, as the functions of this module take it. */
export type ChargeItem = ReadonlyFhirJson<R4.ChargeItem>;

/** The value of `ChargeItem.occurrence[x]`, one of its alternatives. */
export type Occurrence =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> };

const occurrenceAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "occurrenceDateTime", true],
  ["Period", "occurrencePeriod", false],
  ["Timing", "occurrenceTiming", false],
];

/** When the charged service was applied */
export const occurrence = (
  chargeItem: ReadonlyFhirJson<R4.ChargeItem>,
): Occurrence | undefined =>
  choiceValue(chargeItem, occurrenceAlternatives) as Occurrence | undefined;

/** The value of `ChargeItem.product[x]`, one of its alternatives. */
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

/** Product charged */
export const product = (
  chargeItem: ReadonlyFhirJson<R4.ChargeItem>,
): Product | undefined =>
  choiceValue(chargeItem, productAlternatives) as Product | undefined;
