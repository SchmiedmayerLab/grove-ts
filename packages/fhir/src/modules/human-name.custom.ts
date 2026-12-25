//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import type { NameUse } from "../zod/r4/value-sets.generated.js";

type Name = ReadonlyFhirJson<R4.HumanName>;

/** The parts of a name, without empty or `null` entries. */
export interface NameParts {
  readonly prefix: readonly string[];
  readonly given: readonly string[];
  readonly family: string | undefined;
  readonly suffix: readonly string[];
}

const present = (
  values: ReadonlyArray<string | null> | undefined,
): readonly string[] =>
  (values ?? []).filter(
    (value): value is string => value !== null && value.length > 0,
  );

/** The name's parts, skipping the `null` slots of repeating parts. */
export const parts = (name: Name): NameParts => ({
  prefix: present(name.prefix),
  given: present(name.given),
  family:
    name.family === undefined || name.family.length === 0
      ? undefined
      : name.family,
  suffix: present(name.suffix),
});

/** How `format` writes a name. */
export interface FormatOptions {
  /** `"given-family"` (default) writes "Jane Doe", `"family-given"` writes "Doe, Jane". */
  readonly order?: "given-family" | "family-given";
  /** Whether to include prefixes and suffixes; the default is false. */
  readonly affixes?: boolean;
}

/**
 * The name as text: its given names and family name in `order`, with prefixes and suffixes when
 * `affixes` is set. A name without given or family name, also one with only affixes, gives
 * its `text`.
 */
export const format = (
  name: Name,
  options: FormatOptions = {},
): string | undefined => {
  const { prefix, given, family, suffix } = parts(name);
  if (given.length === 0 && family === undefined) return name.text;
  const affixes = options.affixes === true;
  const familyFirst = options.order === "family-given";
  const givenText = given.join(" ");
  const core = familyFirst
    ? [family, givenText]
        .filter((part) => part !== undefined && part.length > 0)
        .join(", ")
    : [givenText, family]
        .filter((part) => part !== undefined && part.length > 0)
        .join(" ");
  return affixes ? [...prefix, core, ...suffix].join(" ") : core;
};

const USE_ORDER: readonly NameUse[] = ["official", "usual"];

/** The official name, else the usual one, else the first name that is not marked `old`. */
export const preferred = (
  names: readonly Name[] | undefined,
): Name | undefined => {
  for (const use of USE_ORDER) {
    const name = names?.find((candidate) => candidate.use === use);
    if (name !== undefined) return name;
  }
  return names?.find((candidate) => candidate.use !== "old");
};
