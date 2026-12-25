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

/** An Immunization, as the functions of this module take it. */
export type Immunization = ReadonlyFhirJson<R4.Immunization>;

/** The value of `Immunization.occurrence[x]`, one of its alternatives. */
export type Occurrence =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const occurrenceAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "occurrenceDateTime", true],
  ["string", "occurrenceString", true],
];

/** Vaccine administration date */
export const occurrence = (
  immunization: ReadonlyFhirJson<R4.Immunization>,
): Occurrence | undefined =>
  choiceValue(immunization, occurrenceAlternatives) as Occurrence | undefined;

/** The value of `Immunization.protocolApplied.doseNumber[x]`, one of its alternatives. */
export type ProtocolAppliedDoseNumber =
  | {
      readonly type: "positiveInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const protocolAppliedDoseNumberAlternatives: readonly ChoiceAlternative[] = [
  ["positiveInt", "doseNumberPositiveInt", true],
  ["string", "doseNumberString", true],
];

/** Dose number within series */
export const protocolAppliedDoseNumber = (
  immunizationProtocolApplied: ReadonlyFhirJson<R4.ImmunizationProtocolApplied>,
): ProtocolAppliedDoseNumber | undefined =>
  choiceValue(
    immunizationProtocolApplied,
    protocolAppliedDoseNumberAlternatives,
  ) as ProtocolAppliedDoseNumber | undefined;

/** The value of `Immunization.protocolApplied.seriesDoses[x]`, one of its alternatives. */
export type ProtocolAppliedSeriesDoses =
  | {
      readonly type: "positiveInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const protocolAppliedSeriesDosesAlternatives: readonly ChoiceAlternative[] = [
  ["positiveInt", "seriesDosesPositiveInt", true],
  ["string", "seriesDosesString", true],
];

/** Recommended number of doses for immunity */
export const protocolAppliedSeriesDoses = (
  immunizationProtocolApplied: ReadonlyFhirJson<R4.ImmunizationProtocolApplied>,
): ProtocolAppliedSeriesDoses | undefined =>
  choiceValue(
    immunizationProtocolApplied,
    protocolAppliedSeriesDosesAlternatives,
  ) as ProtocolAppliedSeriesDoses | undefined;

export * from "./immunization.custom.js";
