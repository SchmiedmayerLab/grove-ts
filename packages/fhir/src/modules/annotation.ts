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

/** An Annotation, as the functions of this module take it. */
export type Annotation = ReadonlyFhirJson<R4.Annotation>;

/** The value of `Annotation.author[x]`, one of its alternatives. */
export type Author =
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const authorAlternatives: readonly ChoiceAlternative[] = [
  ["Reference", "authorReference", false],
  ["string", "authorString", true],
];

/** Individual responsible for the annotation */
export const author = (
  annotation: ReadonlyFhirJson<R4.Annotation>,
): Author | undefined =>
  choiceValue(annotation, authorAlternatives) as Author | undefined;

export * from "./annotation.custom.js";
