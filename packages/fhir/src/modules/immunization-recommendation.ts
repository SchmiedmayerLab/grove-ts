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

/** An ImmunizationRecommendation, as the functions of this module take it. */
export type ImmunizationRecommendation =
  ReadonlyFhirJson<R4.ImmunizationRecommendation>;

/** The value of `ImmunizationRecommendation.recommendation.doseNumber[x]`, one of its alternatives. */
export type RecommendationDoseNumber =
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

const recommendationDoseNumberAlternatives: readonly ChoiceAlternative[] = [
  ["positiveInt", "doseNumberPositiveInt", true],
  ["string", "doseNumberString", true],
];

/** Recommended dose number within series */
export const recommendationDoseNumber = (
  immunizationRecommendationRecommendation: ReadonlyFhirJson<R4.ImmunizationRecommendationRecommendation>,
): RecommendationDoseNumber | undefined =>
  choiceValue(
    immunizationRecommendationRecommendation,
    recommendationDoseNumberAlternatives,
  ) as RecommendationDoseNumber | undefined;

/** The value of `ImmunizationRecommendation.recommendation.seriesDoses[x]`, one of its alternatives. */
export type RecommendationSeriesDoses =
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

const recommendationSeriesDosesAlternatives: readonly ChoiceAlternative[] = [
  ["positiveInt", "seriesDosesPositiveInt", true],
  ["string", "seriesDosesString", true],
];

/** Recommended number of doses for immunity */
export const recommendationSeriesDoses = (
  immunizationRecommendationRecommendation: ReadonlyFhirJson<R4.ImmunizationRecommendationRecommendation>,
): RecommendationSeriesDoses | undefined =>
  choiceValue(
    immunizationRecommendationRecommendation,
    recommendationSeriesDosesAlternatives,
  ) as RecommendationSeriesDoses | undefined;
