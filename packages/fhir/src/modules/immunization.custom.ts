//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { end } from "./date-time.custom.js";

/** Whether the vaccine lot's `expirationDate` lies before `at`. */
export const isExpired = (
  immunization: ReadonlyFhirJson<R4.Immunization>,
  at: Date = new Date(),
): boolean => {
  const expiration =
    immunization.expirationDate === undefined
      ? undefined
      : end({ type: "date", value: immunization.expirationDate });
  return expiration !== undefined && expiration.getTime() < at.getTime();
};
