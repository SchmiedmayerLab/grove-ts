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

/** A MedicinalProductIndication, as the functions of this module take it. */
export type MedicinalProductIndication =
  ReadonlyFhirJson<R4.MedicinalProductIndication>;

/** The value of `MedicinalProductIndication.otherTherapy.medication[x]`, one of its alternatives. */
export type OtherTherapyMedication =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const otherTherapyMedicationAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "medicationCodeableConcept", false],
  ["Reference", "medicationReference", false],
];

/** Reference to a specific medication (active substance, medicinal product or class of products) as part of an indication or contraindication */
export const otherTherapyMedication = (
  medicinalProductIndicationOtherTherapy: ReadonlyFhirJson<R4.MedicinalProductIndicationOtherTherapy>,
): OtherTherapyMedication | undefined =>
  choiceValue(
    medicinalProductIndicationOtherTherapy,
    otherTherapyMedicationAlternatives,
  ) as OtherTherapyMedication | undefined;
