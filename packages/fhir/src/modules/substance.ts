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

/** A Substance, as the functions of this module take it. */
export type Substance = ReadonlyFhirJson<R4.Substance>;

/** The value of `Substance.ingredient.substance[x]`, one of its alternatives. */
export type IngredientSubstance =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const ingredientSubstanceAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "substanceCodeableConcept", false],
  ["Reference", "substanceReference", false],
];

/** A component of the substance */
export const ingredientSubstance = (
  substanceIngredient: ReadonlyFhirJson<R4.SubstanceIngredient>,
): IngredientSubstance | undefined =>
  choiceValue(substanceIngredient, ingredientSubstanceAlternatives) as
    | IngredientSubstance
    | undefined;
