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

/** A MedicationAdministration, as the functions of this module take it. */
export type MedicationAdministration =
  ReadonlyFhirJson<R4.MedicationAdministration>;

/** The value of `MedicationAdministration.medication[x]`, one of its alternatives. */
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

/** What was administered */
export const medication = (
  medicationAdministration: ReadonlyFhirJson<R4.MedicationAdministration>,
): Medication | undefined =>
  choiceValue(medicationAdministration, medicationAlternatives) as
    | Medication
    | undefined;

/** The value of `MedicationAdministration.effective[x]`, one of its alternatives. */
export type Effective =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const effectiveAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "effectiveDateTime", true],
  ["Period", "effectivePeriod", false],
];

/** Start and end time of administration */
export const effective = (
  medicationAdministration: ReadonlyFhirJson<R4.MedicationAdministration>,
): Effective | undefined =>
  choiceValue(medicationAdministration, effectiveAlternatives) as
    | Effective
    | undefined;

/** The value of `MedicationAdministration.dosage.rate[x]`, one of its alternatives. */
export type DosageRate =
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> }
  | {
      readonly type: "Quantity";
      readonly value: ReadonlyFhirJson<R4.Quantity>;
    };

const dosageRateAlternatives: readonly ChoiceAlternative[] = [
  ["Ratio", "rateRatio", false],
  ["Quantity", "rateQuantity", false],
];

/** Dose quantity per unit of time */
export const dosageRate = (
  medicationAdministrationDosage: ReadonlyFhirJson<R4.MedicationAdministrationDosage>,
): DosageRate | undefined =>
  choiceValue(medicationAdministrationDosage, dosageRateAlternatives) as
    | DosageRate
    | undefined;
