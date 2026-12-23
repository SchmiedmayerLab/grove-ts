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

/** A SupplyRequest, as the functions of this module take it. */
export type SupplyRequest = ReadonlyFhirJson<R4.SupplyRequest>;

/** The value of `SupplyRequest.item[x]`, one of its alternatives. */
export type Item =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const itemAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "itemCodeableConcept", false],
  ["Reference", "itemReference", false],
];

/** Medication, Substance, or Device requested to be supplied */
export const item = (
  supplyRequest: ReadonlyFhirJson<R4.SupplyRequest>,
): Item | undefined =>
  choiceValue(supplyRequest, itemAlternatives) as Item | undefined;

/** The value of `SupplyRequest.parameter.value[x]`, one of its alternatives. */
export type ParameterValue =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const parameterValueAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "valueCodeableConcept", false],
  ["Quantity", "valueQuantity", false],
  ["Range", "valueRange", false],
  ["boolean", "valueBoolean", true],
];

/** Value of detail */
export const parameterValue = (
  supplyRequestParameter: ReadonlyFhirJson<R4.SupplyRequestParameter>,
): ParameterValue | undefined =>
  choiceValue(supplyRequestParameter, parameterValueAlternatives) as
    | ParameterValue
    | undefined;

/** The value of `SupplyRequest.occurrence[x]`, one of its alternatives. */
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

/** When the request should be fulfilled */
export const occurrence = (
  supplyRequest: ReadonlyFhirJson<R4.SupplyRequest>,
): Occurrence | undefined =>
  choiceValue(supplyRequest, occurrenceAlternatives) as Occurrence | undefined;
