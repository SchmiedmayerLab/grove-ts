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

/** A ServiceRequest, as the functions of this module take it. */
export type ServiceRequest = ReadonlyFhirJson<R4.ServiceRequest>;

/** The value of `ServiceRequest.quantity[x]`, one of its alternatives. */
export type Quantity =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> };

const quantityAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "quantityQuantity", false],
  ["Ratio", "quantityRatio", false],
  ["Range", "quantityRange", false],
];

/** Service amount */
export const quantity = (
  serviceRequest: ReadonlyFhirJson<R4.ServiceRequest>,
): Quantity | undefined =>
  choiceValue(serviceRequest, quantityAlternatives) as Quantity | undefined;

/** The value of `ServiceRequest.occurrence[x]`, one of its alternatives. */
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

/** When service should occur */
export const occurrence = (
  serviceRequest: ReadonlyFhirJson<R4.ServiceRequest>,
): Occurrence | undefined =>
  choiceValue(serviceRequest, occurrenceAlternatives) as Occurrence | undefined;

/** The value of `ServiceRequest.asNeeded[x]`, one of its alternatives. */
export type AsNeeded =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const asNeededAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "asNeededBoolean", true],
  ["CodeableConcept", "asNeededCodeableConcept", false],
];

/** Preconditions for service */
export const asNeeded = (
  serviceRequest: ReadonlyFhirJson<R4.ServiceRequest>,
): AsNeeded | undefined =>
  choiceValue(serviceRequest, asNeededAlternatives) as AsNeeded | undefined;
