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

/** A MedicinalProductInteraction, as the functions of this module take it. */
export type MedicinalProductInteraction =
  ReadonlyFhirJson<R4.MedicinalProductInteraction>;

/** The value of `MedicinalProductInteraction.interactant.item[x]`, one of its alternatives. */
export type InteractantItem =
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const interactantItemAlternatives: readonly ChoiceAlternative[] = [
  ["Reference", "itemReference", false],
  ["CodeableConcept", "itemCodeableConcept", false],
];

/** The specific medication, food or laboratory test that interacts */
export const interactantItem = (
  medicinalProductInteractionInteractant: ReadonlyFhirJson<R4.MedicinalProductInteractionInteractant>,
): InteractantItem | undefined =>
  choiceValue(
    medicinalProductInteractionInteractant,
    interactantItemAlternatives,
  ) as InteractantItem | undefined;
