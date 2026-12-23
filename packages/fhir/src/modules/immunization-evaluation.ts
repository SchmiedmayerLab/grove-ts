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

/** An ImmunizationEvaluation, as the functions of this module take it. */
export type ImmunizationEvaluation =
  ReadonlyFhirJson<R4.ImmunizationEvaluation>;

/** The value of `ImmunizationEvaluation.doseNumber[x]`, one of its alternatives. */
export type DoseNumber =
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

const doseNumberAlternatives: readonly ChoiceAlternative[] = [
  ["positiveInt", "doseNumberPositiveInt", true],
  ["string", "doseNumberString", true],
];

/** Dose number within series */
export const doseNumber = (
  immunizationEvaluation: ReadonlyFhirJson<R4.ImmunizationEvaluation>,
): DoseNumber | undefined =>
  choiceValue(immunizationEvaluation, doseNumberAlternatives) as
    | DoseNumber
    | undefined;

/** The value of `ImmunizationEvaluation.seriesDoses[x]`, one of its alternatives. */
export type SeriesDoses =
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

const seriesDosesAlternatives: readonly ChoiceAlternative[] = [
  ["positiveInt", "seriesDosesPositiveInt", true],
  ["string", "seriesDosesString", true],
];

/** Recommended number of doses for immunity */
export const seriesDoses = (
  immunizationEvaluation: ReadonlyFhirJson<R4.ImmunizationEvaluation>,
): SeriesDoses | undefined =>
  choiceValue(immunizationEvaluation, seriesDosesAlternatives) as
    | SeriesDoses
    | undefined;
