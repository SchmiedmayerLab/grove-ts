//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { ConversionError } from "./error.js";

/**
 * An instant as a FHIR `dateTime` at an offset: millisecond precision without trailing fraction
 * zeros, and `Z` for a zero offset.
 */
export const dateTimeAt = (epoch: number, offsetMinutes = 0): string => {
  const [seconds = "", milliseconds = ""] = new Date(
    epoch + offsetMinutes * 60_000,
  )
    .toISOString()
    .slice(0, -1)
    .split(".");
  const fraction = milliseconds.replace(/0{1,3}$/u, "");
  const wall = fraction === "" ? seconds : `${seconds}.${fraction}`;
  return wall + offsetText(offsetMinutes);
};

/** `Z` for a zero offset, otherwise `±hh:mm`. */
export const offsetText = (minutes: number): string => {
  if (minutes === 0) return "Z";
  const magnitude = Math.abs(minutes);
  const part = (value: number): string => String(value).padStart(2, "0");
  return `${minutes < 0 ? "-" : "+"}${part(Math.trunc(magnitude / 60))}:${part(magnitude % 60)}`;
};

/** The conversion instant in UTC. */
export const utcInstant = (date: Date): string => {
  const year = date instanceof Date ? date.getUTCFullYear() : Number.NaN;
  if (!(year >= 1 && year <= 9999)) {
    throw new ConversionError(
      "invalid-payload",
      "recordedAt",
      "must be a valid date in the years 1 to 9999.",
    );
  }
  return dateTimeAt(date.getTime());
};
