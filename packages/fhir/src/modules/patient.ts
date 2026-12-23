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

/** A Patient, as the functions of this module take it. */
export type Patient = ReadonlyFhirJson<R4.Patient>;

/** The value of `Patient.deceased[x]`, one of its alternatives. */
export type Deceased =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const deceasedAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "deceasedBoolean", true],
  ["dateTime", "deceasedDateTime", true],
];

/** Indicates if the individual is deceased or not */
export const deceased = (
  patient: ReadonlyFhirJson<R4.Patient>,
): Deceased | undefined =>
  choiceValue(patient, deceasedAlternatives) as Deceased | undefined;

/** The value of `Patient.multipleBirth[x]`, one of its alternatives. */
export type MultipleBirth =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const multipleBirthAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "multipleBirthBoolean", true],
  ["integer", "multipleBirthInteger", true],
];

/** Whether patient is part of a multiple birth */
export const multipleBirth = (
  patient: ReadonlyFhirJson<R4.Patient>,
): MultipleBirth | undefined =>
  choiceValue(patient, multipleBirthAlternatives) as MultipleBirth | undefined;

export * from "./patient.custom.js";
