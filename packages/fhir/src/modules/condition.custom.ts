//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { contains } from "./codeable-concept.custom.js";

type ConditionJson = ReadonlyFhirJson<R4.Condition>;

const CLINICAL = "http://terminology.hl7.org/CodeSystem/condition-clinical";
const VERIFICATION =
  "http://terminology.hl7.org/CodeSystem/condition-ver-status";

/**
 * Whether the condition's `clinicalStatus` is `active`, `recurrence` or `relapse`, or
 * `undefined` without a clinical status.
 */
export const isActive = (condition: ConditionJson): boolean | undefined => {
  if (condition.clinicalStatus === undefined) return undefined;
  return ["active", "recurrence", "relapse"].some((code) =>
    contains(condition.clinicalStatus, { system: CLINICAL, code }),
  );
};

/** Whether the condition's `verificationStatus` is `confirmed`. */
export const isConfirmed = (condition: ConditionJson): boolean =>
  contains(condition.verificationStatus, {
    system: VERIFICATION,
    code: "confirmed",
  });
