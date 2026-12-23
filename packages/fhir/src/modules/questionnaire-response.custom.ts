//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

type Item = ReadonlyFhirJson<R4.QuestionnaireResponseItem>;

const children = (item: Item): readonly Item[] => [
  ...(item.item ?? []),
  ...(item.answer ?? []).flatMap((answer) => answer.item ?? []),
];

const allItems = (level: readonly Item[]): readonly Item[] =>
  level.flatMap((candidate) => [candidate, ...allItems(children(candidate))]);

/**
 * The items a linkId or a path of linkIds names. A linkId alone names its items at any depth;
 * a path names them from the top level down. Nested items are found both directly beneath an
 * item and beneath its answers.
 */
export const items = (
  response: ReadonlyFhirJson<R4.QuestionnaireResponse>,
  linkId: string | readonly string[],
): readonly Item[] => {
  if (typeof linkId === "string") {
    return allItems(response.item ?? []).filter(
      (candidate) => candidate.linkId === linkId,
    );
  }
  let level: readonly Item[] = response.item ?? [];
  for (const [index, segment] of linkId.entries()) {
    const matching = level.filter((candidate) => candidate.linkId === segment);
    level = index === linkId.length - 1 ? matching : matching.flatMap(children);
  }
  return linkId.length === 0 ? [] : level;
};

/** The single item a linkId or path names, or `undefined` when there is none or more than one. */
export const item = (
  response: ReadonlyFhirJson<R4.QuestionnaireResponse>,
  linkId: string | readonly string[],
): Item | undefined => {
  const found = items(response, linkId);
  return found.length === 1 ? found[0] : undefined;
};

const leaves = (level: readonly Item[], linkId: string): readonly Item[] =>
  level.flatMap((candidate) => {
    const below = children(candidate);
    if (below.length === 0)
      return candidate.linkId === linkId ? [candidate] : [];
    return leaves(below, linkId);
  });

/** The items with `linkId` and no nested items, at any depth, also beneath answers. */
export const leafItems = (
  response: ReadonlyFhirJson<R4.QuestionnaireResponse>,
  linkId: string,
): readonly Item[] => leaves(response.item ?? [], linkId);

/** The single leaf item with `linkId`, or `undefined` when there is none or more than one. */
export const leafItem = (
  response: ReadonlyFhirJson<R4.QuestionnaireResponse>,
  linkId: string,
): Item | undefined => {
  const found = leafItems(response, linkId);
  return found.length === 1 ? found[0] : undefined;
};
