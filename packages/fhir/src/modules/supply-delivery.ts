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

/** A SupplyDelivery, as the functions of this module take it. */
export type SupplyDelivery = ReadonlyFhirJson<R4.SupplyDelivery>;

/** The value of `SupplyDelivery.suppliedItem.item[x]`, one of its alternatives. */
export type SuppliedItemItem =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const suppliedItemItemAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "itemCodeableConcept", false],
  ["Reference", "itemReference", false],
];

/** Medication, Substance, or Device supplied */
export const suppliedItemItem = (
  supplyDeliverySuppliedItem: ReadonlyFhirJson<R4.SupplyDeliverySuppliedItem>,
): SuppliedItemItem | undefined =>
  choiceValue(supplyDeliverySuppliedItem, suppliedItemItemAlternatives) as
    | SuppliedItemItem
    | undefined;

/** The value of `SupplyDelivery.occurrence[x]`, one of its alternatives. */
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

/** When event occurred */
export const occurrence = (
  supplyDelivery: ReadonlyFhirJson<R4.SupplyDelivery>,
): Occurrence | undefined =>
  choiceValue(supplyDelivery, occurrenceAlternatives) as Occurrence | undefined;
