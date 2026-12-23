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

/** A DeviceRequest, as the functions of this module take it. */
export type DeviceRequest = ReadonlyFhirJson<R4.DeviceRequest>;

/** The value of `DeviceRequest.code[x]`, one of its alternatives. */
export type Code =
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const codeAlternatives: readonly ChoiceAlternative[] = [
  ["Reference", "codeReference", false],
  ["CodeableConcept", "codeCodeableConcept", false],
];

/** Device requested */
export const code = (
  deviceRequest: ReadonlyFhirJson<R4.DeviceRequest>,
): Code | undefined =>
  choiceValue(deviceRequest, codeAlternatives) as Code | undefined;

/** The value of `DeviceRequest.parameter.value[x]`, one of its alternatives. */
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
  deviceRequestParameter: ReadonlyFhirJson<R4.DeviceRequestParameter>,
): ParameterValue | undefined =>
  choiceValue(deviceRequestParameter, parameterValueAlternatives) as
    | ParameterValue
    | undefined;

/** The value of `DeviceRequest.occurrence[x]`, one of its alternatives. */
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

/** Desired time or schedule for use */
export const occurrence = (
  deviceRequest: ReadonlyFhirJson<R4.DeviceRequest>,
): Occurrence | undefined =>
  choiceValue(deviceRequest, occurrenceAlternatives) as Occurrence | undefined;
