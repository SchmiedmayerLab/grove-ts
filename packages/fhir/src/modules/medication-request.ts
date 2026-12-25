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

/** A MedicationRequest, as the functions of this module take it. */
export type MedicationRequest = ReadonlyFhirJson<R4.MedicationRequest>;

/** The value of `MedicationRequest.reported[x]`, one of its alternatives. */
export type Reported =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const reportedAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "reportedBoolean", true],
  ["Reference", "reportedReference", false],
];

/** Reported rather than primary record */
export const reported = (
  medicationRequest: ReadonlyFhirJson<R4.MedicationRequest>,
): Reported | undefined =>
  choiceValue(medicationRequest, reportedAlternatives) as Reported | undefined;

/** The value of `MedicationRequest.medication[x]`, one of its alternatives. */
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

/** Medication to be taken */
export const medication = (
  medicationRequest: ReadonlyFhirJson<R4.MedicationRequest>,
): Medication | undefined =>
  choiceValue(medicationRequest, medicationAlternatives) as
    | Medication
    | undefined;

/** The value of `MedicationRequest.substitution.allowed[x]`, one of its alternatives. */
export type SubstitutionAllowed =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const substitutionAllowedAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "allowedBoolean", true],
  ["CodeableConcept", "allowedCodeableConcept", false],
];

/** Whether substitution is allowed or not */
export const substitutionAllowed = (
  medicationRequestSubstitution: ReadonlyFhirJson<R4.MedicationRequestSubstitution>,
): SubstitutionAllowed | undefined =>
  choiceValue(
    medicationRequestSubstitution,
    substitutionAllowedAlternatives,
  ) as SubstitutionAllowed | undefined;
