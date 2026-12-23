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

/** A Library, as the functions of this module take it. */
export type Library = ReadonlyFhirJson<R4.Library>;

/** The value of `Library.subject[x]`, one of its alternatives. */
export type Subject =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const subjectAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "subjectCodeableConcept", false],
  ["Reference", "subjectReference", false],
];

/** Type of individual the library content is focused on */
export const subject = (
  library: ReadonlyFhirJson<R4.Library>,
): Subject | undefined =>
  choiceValue(library, subjectAlternatives) as Subject | undefined;
