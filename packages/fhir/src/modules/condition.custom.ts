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

type ConditionJson = ReadonlyFhirJson<R4.Condition>;

const CLINICAL = "http://terminology.hl7.org/CodeSystem/condition-clinical";
const VERIFICATION =
  "http://terminology.hl7.org/CodeSystem/condition-ver-status";

/**
 * Whether the condition's `clinicalStatus` is `active`, `recurrence` or `relapse`, or
 * `undefined` when it has no clinical status from the condition-clinical code system.
 */
export const isActive = (condition: ConditionJson): boolean | undefined =>
  hasStatus(condition.clinicalStatus, CLINICAL, [
    "active",
    "recurrence",
    "relapse",
  ]);

/**
 * Whether the condition's `verificationStatus` is `confirmed`, or `undefined` when it has no
 * verification status from the condition-ver-status code system.
 */
export const isConfirmed = (condition: ConditionJson): boolean | undefined =>
  hasStatus(condition.verificationStatus, VERIFICATION, ["confirmed"]);
