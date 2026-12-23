//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { range } from "./date-time.custom.js";

type PatientJson = ReadonlyFhirJson<R4.Patient>;

/**
 * The patient's age in whole years at `at`, from `birthDate`. A partial birth date such as
 * `1980` or `1980-05` counts from its last day, so the age is never overstated.
 */
export const ageInYears = (
  patient: PatientJson,
  at: Date = new Date(),
): number | undefined => {
  const birth = range(patient.birthDate)?.end;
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
