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

/** Whether the slot ended before `at`. */
export const isPast = (
  slot: ReadonlyFhirJson<R4.Slot>,
  at: Date = new Date(),
): boolean => {
  const endsAt = range(slot.end)?.end;
  return endsAt !== undefined && endsAt.getTime() < at.getTime();
};
