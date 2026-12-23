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

/** A Population, as the functions of this module take it. */
export type Population = ReadonlyFhirJson<R4.Population>;

/** The value of `Population.age[x]`, one of its alternatives. */
export type Age =
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const ageAlternatives: readonly ChoiceAlternative[] = [
  ["Range", "ageRange", false],
  ["CodeableConcept", "ageCodeableConcept", false],
];

/** The age of the specific population */
export const age = (
  population: ReadonlyFhirJson<R4.Population>,
): Age | undefined =>
  choiceValue(population, ageAlternatives) as Age | undefined;
