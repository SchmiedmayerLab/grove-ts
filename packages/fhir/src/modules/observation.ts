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

/** An Observation, as the functions of this module take it. */
export type Observation = ReadonlyFhirJson<R4.Observation>;

/** The value of `Observation.effective[x]`, one of its alternatives. */
export type Effective =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> }
  | {
      readonly type: "instant";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const effectiveAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "effectiveDateTime", true],
  ["Period", "effectivePeriod", false],
  ["Timing", "effectiveTiming", false],
  ["instant", "effectiveInstant", true],
];

/** Clinically relevant time/time-period for observation */
export const effective = (
  observation: ReadonlyFhirJson<R4.Observation>,
): Effective | undefined =>
  choiceValue(observation, effectiveAlternatives) as Effective | undefined;

/** The value of `Observation.value[x]`, one of its alternatives. */
export type Value =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> }
  | {
      readonly type: "SampledData";
      readonly value: ReadonlyFhirJson<R4.SampledData>;
    }
  | {
      readonly type: "time";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const valueAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "valueQuantity", false],
  ["CodeableConcept", "valueCodeableConcept", false],
  ["string", "valueString", true],
  ["boolean", "valueBoolean", true],
  ["integer", "valueInteger", true],
  ["Range", "valueRange", false],
  ["Ratio", "valueRatio", false],
  ["SampledData", "valueSampledData", false],
  ["time", "valueTime", true],
  ["dateTime", "valueDateTime", true],
  ["Period", "valuePeriod", false],
];

/** Actual result */
export const value = (
  observation: ReadonlyFhirJson<R4.Observation>,
): Value | undefined =>
  choiceValue(observation, valueAlternatives) as Value | undefined;

/** The value of `Observation.component.value[x]`, one of its alternatives. */
export type ComponentValue =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> }
  | {
      readonly type: "SampledData";
      readonly value: ReadonlyFhirJson<R4.SampledData>;
    }
  | {
      readonly type: "time";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const componentValueAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "valueQuantity", false],
  ["CodeableConcept", "valueCodeableConcept", false],
  ["string", "valueString", true],
  ["boolean", "valueBoolean", true],
  ["integer", "valueInteger", true],
  ["Range", "valueRange", false],
  ["Ratio", "valueRatio", false],
  ["SampledData", "valueSampledData", false],
  ["time", "valueTime", true],
  ["dateTime", "valueDateTime", true],
  ["Period", "valuePeriod", false],
];

/** Actual component result */
export const componentValue = (
  observationComponent: ReadonlyFhirJson<R4.ObservationComponent>,
): ComponentValue | undefined =>
  choiceValue(observationComponent, componentValueAlternatives) as
    | ComponentValue
    | undefined;
