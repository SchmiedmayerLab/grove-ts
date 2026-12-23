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

/** A Medication, as the functions of this module take it. */
export type Medication = ReadonlyFhirJson<R4.Medication>;

/** The value of `Medication.ingredient.item[x]`, one of its alternatives. */
export type IngredientItem =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const ingredientItemAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "itemCodeableConcept", false],
  ["Reference", "itemReference", false],
];

/** The actual ingredient or content */
export const ingredientItem = (
  medicationIngredient: ReadonlyFhirJson<R4.MedicationIngredient>,
): IngredientItem | undefined =>
  choiceValue(medicationIngredient, ingredientItemAlternatives) as
    | IngredientItem
    | undefined;
