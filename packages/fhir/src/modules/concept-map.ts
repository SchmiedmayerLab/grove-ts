//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:modules` after changing the generator or a custom module.
//

import type * as R4 from "fhir/r4.js";
import { type ChoiceAlternative, choiceValue } from "../support/choice.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

/** A ConceptMap, as the functions of this module take it. */
export type ConceptMap = ReadonlyFhirJson<R4.ConceptMap>;

/** The value of `ConceptMap.source[x]`, one of its alternatives. */
export type Source =
  | {
      readonly type: "uri";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const sourceAlternatives: readonly ChoiceAlternative[] = [
  ["uri", "sourceUri", true],
  ["canonical", "sourceCanonical", true],
];

/** The source value set that contains the concepts that are being mapped */
export const source = (
  conceptMap: ReadonlyFhirJson<R4.ConceptMap>,
): Source | undefined =>
  choiceValue(conceptMap, sourceAlternatives) as Source | undefined;

/** The value of `ConceptMap.target[x]`, one of its alternatives. */
export type Target =
  | {
      readonly type: "uri";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const targetAlternatives: readonly ChoiceAlternative[] = [
  ["uri", "targetUri", true],
  ["canonical", "targetCanonical", true],
];

/** The target value set which provides context for the mappings */
export const target = (
  conceptMap: ReadonlyFhirJson<R4.ConceptMap>,
): Target | undefined =>
  choiceValue(conceptMap, targetAlternatives) as Target | undefined;
