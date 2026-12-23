//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import { hasStatus } from "../support/status.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

type AllergyJson = ReadonlyFhirJson<R4.AllergyIntolerance>;

const CLINICAL =
  "http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical";
const VERIFICATION =
  "http://terminology.hl7.org/CodeSystem/allergyintolerance-verification";

/**
 * Whether the allergy's `clinicalStatus` is `active`, or `undefined` when it has no clinical
 * status from the allergyintolerance-clinical code system.
 */
export const isActive = (allergy: AllergyJson): boolean | undefined =>
  hasStatus(allergy.clinicalStatus, CLINICAL, ["active"]);

/**
 * Whether the allergy's `verificationStatus` is `confirmed`, or `undefined` when it has no
 * verification status from the allergyintolerance-verification code system.
 */
export const isConfirmed = (allergy: AllergyJson): boolean | undefined =>
  hasStatus(allergy.verificationStatus, VERIFICATION, ["confirmed"]);
