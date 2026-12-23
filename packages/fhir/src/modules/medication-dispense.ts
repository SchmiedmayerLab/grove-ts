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

/** A MedicationDispense, as the functions of this module take it. */
export type MedicationDispense = ReadonlyFhirJson<R4.MedicationDispense>;

/** The value of `MedicationDispense.statusReason[x]`, one of its alternatives. */
export type StatusReason =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const statusReasonAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "statusReasonCodeableConcept", false],
  ["Reference", "statusReasonReference", false],
];

/** Why a dispense was not performed */
export const statusReason = (
  medicationDispense: ReadonlyFhirJson<R4.MedicationDispense>,
): StatusReason | undefined =>
  choiceValue(medicationDispense, statusReasonAlternatives) as
    | StatusReason
    | undefined;

/** The value of `MedicationDispense.medication[x]`, one of its alternatives. */
export type Medication =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const medicationAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "medicationCodeableConcept", false],
  ["Reference", "medicationReference", false],
];

/** What medication was supplied */
export const medication = (
  medicationDispense: ReadonlyFhirJson<R4.MedicationDispense>,
): Medication | undefined =>
  choiceValue(medicationDispense, medicationAlternatives) as
    | Medication
    | undefined;
