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

/** A MedicationStatement, as the functions of this module take it. */
export type MedicationStatement = ReadonlyFhirJson<R4.MedicationStatement>;

/** The value of `MedicationStatement.medication[x]`, one of its alternatives. */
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

/** What medication was taken */
export const medication = (
  medicationStatement: ReadonlyFhirJson<R4.MedicationStatement>,
): Medication | undefined =>
  choiceValue(medicationStatement, medicationAlternatives) as
    | Medication
    | undefined;

/** The value of `MedicationStatement.effective[x]`, one of its alternatives. */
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

/** The date/time or interval when the medication is/was/will be taken */
export const effective = (
  medicationStatement: ReadonlyFhirJson<R4.MedicationStatement>,
): Effective | undefined =>
  choiceValue(medicationStatement, effectiveAlternatives) as
    | Effective
    | undefined;
