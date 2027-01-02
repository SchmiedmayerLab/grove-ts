//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { span } from "./date-time.custom.js";

type PatientJson = ReadonlyFhirJson<R4.Patient>;

const FULL_DATE = /^\d{4}-\d{2}-\d{2}$/u;

/**
 * The patient's age in whole years at `at`, from `birthDate`. A full birth date counts from
 * its day, so the age grows on the birthday; a partial one such as `1980` or `1980-05` counts
 * from its last day, so the age is never overstated.
 */
export const ageInYears = (
  patient: PatientJson,
  at: Date = new Date(),
): number | undefined => {
  const birthSpan = span(patient.birthDate);
  const birth =
    patient.birthDate !== undefined && FULL_DATE.test(patient.birthDate)
      ? birthSpan?.start
      : birthSpan?.end;
  if (birth === undefined || birth.getTime() > at.getTime()) return undefined;
  let age = at.getFullYear() - birth.getFullYear();
  const birthdayPassed =
    at.getMonth() > birth.getMonth() ||
    (at.getMonth() === birth.getMonth() && at.getDate() >= birth.getDate());
  if (!birthdayPassed) age -= 1;
  return age;
};

/**
 * Whether the patient is deceased: `deceasedBoolean` true, or a `deceasedDateTime`, also one
 * carried only by its `_deceasedDateTime` element.
 */
export const isDeceased = (patient: PatientJson): boolean =>
  patient.deceasedBoolean === true ||
  patient.deceasedDateTime !== undefined ||
  patient._deceasedDateTime !== undefined;
