//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import { ConversionError } from "../exchange/error.js";
import { dateTimeAt } from "../exchange/instant.js";

const TIMESTAMP =
  /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:[0-5]\d)(?:\.(\d{1,9}))?(?:Z|([+-])(\d{2}):(\d{2}))$/u;

/** An exact source timestamp. */
export interface Timestamp {
  /** The spelling of the source. */
  readonly text: string;
  /** The whole second since 1970. */
  readonly second: number;
  /** The exact instant since 1970. */
  readonly nanoseconds: bigint;
}

const invalid = (path: string, problem: string): ConversionError =>
  new ConversionError("invalid-payload", path, problem);

/** Reads an RFC 3339 timestamp with up to nine fraction digits, which it keeps as spelled. */
export const timestamp = (text: string, path: string): Timestamp => {
  const match = TIMESTAMP.exec(text);
  const [, wall = "", fraction = "", sign, hours = "0", minutes = "0"] =
    match ?? [];
  const seconds = Date.parse(`${wall}Z`) / 1000;
  const offset = Number(hours) * 60 + Number(minutes);
  if (
    Number.isNaN(seconds) ||
    // Date.parse carries a day past its month over to the next.
    dateTimeAt(seconds * 1000) !== `${wall}Z` ||
    wall.startsWith("0000") ||
    Number(minutes) > 59 ||
    offset > 14 * 60 ||
    (sign === "-" && offset === 0)
  ) {
    throw invalid(path, "must be an RFC 3339 timestamp with a UTC offset.");
  }
  const utc = seconds - (sign === "-" ? -offset : offset) * 60;
  return {
    text,
    second: utc,
    nanoseconds: BigInt(utc) * 1_000_000_000n + BigInt(fraction.padEnd(9, "0")),
  };
};

/** The timestamp of a UTC instant at its separately stated offset, such as `-25200s`. */
export const timestampAt = <Instant extends string, Offset extends string>(
  members: Readonly<Record<Instant | Offset, string>>,
  instant: Instant,
  offset: Offset,
  path: string,
): Timestamp => {
  const { text, second, nanoseconds } = timestamp(
    members[instant],
    `${path}.${instant}`,
  );
  const seconds = Number(/^(-?\d+)(?:\.0+)?s$/u.exec(members[offset])?.[1]);
  if (seconds % 60 !== 0 || Math.abs(seconds) > 14 * 3600) {
    throw invalid(
      `${path}.${offset}`,
      "must be whole minutes within 14 hours.",
    );
  }
  const wall = dateTimeAt(second * 1000, seconds / 60);
  const fraction = /\.\d+/u.exec(text)?.[0] ?? "";
  return {
    text: wall.slice(0, 19) + fraction + wall.slice(19),
    second,
    nanoseconds,
  };
};

/** The exact period between two timestamps, the end after the start. */
export const period = (
  start: Timestamp,
  end: Timestamp,
  path: string,
): Required<Pick<R4.Period, "end" | "start">> => {
  if (end.nanoseconds <= start.nanoseconds) {
    throw invalid(path, "must end after its start.");
  }
  return { start: start.text, end: end.text };
};

/** Whether seconds fit between two timestamps. */
export const fits = (
  seconds: number,
  start: Timestamp,
  end: Timestamp,
): boolean =>
  Number.isSafeInteger(seconds) &&
  BigInt(seconds) * 1_000_000_000n <= end.nanoseconds - start.nanoseconds;
