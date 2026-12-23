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

/** A RiskAssessment, as the functions of this module take it. */
export type RiskAssessment = ReadonlyFhirJson<R4.RiskAssessment>;

/** The value of `RiskAssessment.occurrence[x]`, one of its alternatives. */
export type Occurrence =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const occurrenceAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "occurrenceDateTime", true],
  ["Period", "occurrencePeriod", false],
];

/** When was assessment made? */
export const occurrence = (
  riskAssessment: ReadonlyFhirJson<R4.RiskAssessment>,
): Occurrence | undefined =>
  choiceValue(riskAssessment, occurrenceAlternatives) as Occurrence | undefined;

/** The value of `RiskAssessment.prediction.probability[x]`, one of its alternatives. */
export type PredictionProbability =
  | {
      readonly type: "decimal";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> };

const predictionProbabilityAlternatives: readonly ChoiceAlternative[] = [
  ["decimal", "probabilityDecimal", true],
  ["Range", "probabilityRange", false],
];

/** Likelihood of specified outcome */
export const predictionProbability = (
  riskAssessmentPrediction: ReadonlyFhirJson<R4.RiskAssessmentPrediction>,
): PredictionProbability | undefined =>
  choiceValue(riskAssessmentPrediction, predictionProbabilityAlternatives) as
    | PredictionProbability
    | undefined;

/** The value of `RiskAssessment.prediction.when[x]`, one of its alternatives. */
export type PredictionWhen =
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> };

const predictionWhenAlternatives: readonly ChoiceAlternative[] = [
  ["Period", "whenPeriod", false],
  ["Range", "whenRange", false],
];

/** Timeframe or age range */
export const predictionWhen = (
  riskAssessmentPrediction: ReadonlyFhirJson<R4.RiskAssessmentPrediction>,
): PredictionWhen | undefined =>
  choiceValue(riskAssessmentPrediction, predictionWhenAlternatives) as
    | PredictionWhen
    | undefined;
