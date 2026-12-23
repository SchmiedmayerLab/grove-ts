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

/** A NutritionOrder, as the functions of this module take it. */
export type NutritionOrder = ReadonlyFhirJson<R4.NutritionOrder>;

/** The value of `NutritionOrder.enteralFormula.administration.rate[x]`, one of its alternatives. */
export type EnteralFormulaAdministrationRate =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> };

const enteralFormulaAdministrationRateAlternatives: readonly ChoiceAlternative[] =
  [
    ["Quantity", "rateQuantity", false],
    ["Ratio", "rateRatio", false],
  ];

/** Speed with which the formula is provided per period of time */
export const enteralFormulaAdministrationRate = (
  nutritionOrderEnteralFormulaAdministration: ReadonlyFhirJson<R4.NutritionOrderEnteralFormulaAdministration>,
): EnteralFormulaAdministrationRate | undefined =>
  choiceValue(
    nutritionOrderEnteralFormulaAdministration,
    enteralFormulaAdministrationRateAlternatives,
  ) as EnteralFormulaAdministrationRate | undefined;
