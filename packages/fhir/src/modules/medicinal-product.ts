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

/** A MedicinalProduct, as the functions of this module take it. */
export type MedicinalProduct = ReadonlyFhirJson<R4.MedicinalProduct>;

/** The value of `MedicinalProduct.specialDesignation.indication[x]`, one of its alternatives. */
export type SpecialDesignationIndication =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const specialDesignationIndicationAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "indicationCodeableConcept", false],
  ["Reference", "indicationReference", false],
];

/** Condition for which the medicinal use applies */
export const specialDesignationIndication = (
  medicinalProductSpecialDesignation: ReadonlyFhirJson<R4.MedicinalProductSpecialDesignation>,
): SpecialDesignationIndication | undefined =>
  choiceValue(
    medicinalProductSpecialDesignation,
    specialDesignationIndicationAlternatives,
  ) as SpecialDesignationIndication | undefined;
