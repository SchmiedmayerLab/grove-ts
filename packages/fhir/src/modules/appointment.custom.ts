//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { toDate } from "./date-time.custom.js";

type AppointmentJson = ReadonlyFhirJson<R4.Appointment>;

/** Whether the appointment ended before `at`. */
export const isPast = (
  appointment: AppointmentJson,
  at: Date = new Date(),
): boolean => {
  const endsAt = toDate(appointment.end);
  return endsAt !== undefined && endsAt.getTime() < at.getTime();
};

/** Whether the appointment starts after `at`. */
export const isUpcoming = (
  appointment: AppointmentJson,
  at: Date = new Date(),
): boolean => {
  const startsAt = toDate(appointment.start);
  return startsAt !== undefined && startsAt.getTime() > at.getTime();
};
