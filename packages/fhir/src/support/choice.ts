//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/** One alternative of a choice element: its FHIR type, its JSON key, and whether it is primitive. */
export type ChoiceAlternative = readonly [
  type: string,
  key: string,
  primitive: boolean,
];

/** The value of a choice element, as the generated accessors return it before narrowing. */
export interface ChoiceValue {
  readonly type: string;
  readonly value: unknown;
  readonly element?: unknown;
}

/**
 * Reads the one alternative of a choice element that `owner` carries.
 *
 * A primitive alternative is present through its value, its `_` element, or both; `null`
 * counts as absent. Nothing
 * present returns `undefined`, and so do two present alternatives, which only unparsed input can
 * carry: the accessor does not pick one.
 */
export const choiceValue = (
  owner: object,
  alternatives: readonly ChoiceAlternative[],
): ChoiceValue | undefined => {
  const record = owner as Readonly<Record<string, unknown>>;
  let found: ChoiceValue | undefined;
  for (const [type, key, primitive] of alternatives) {
    // `null` is no FHIR JSON value outside repeating primitives, so it counts as absent.
    const value = record[key] ?? undefined;
    const element = primitive ? (record[`_${key}`] ?? undefined) : undefined;
    if (value === undefined && element === undefined) continue;
    if (found !== undefined) return undefined;
    found = primitive ? { type, value, element } : { type, value };
  }
  return found;
};
