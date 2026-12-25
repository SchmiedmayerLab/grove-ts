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

/** A GuidanceResponse, as the functions of this module take it. */
export type GuidanceResponse = ReadonlyFhirJson<R4.GuidanceResponse>;

/** The value of `GuidanceResponse.module[x]`, one of its alternatives. */
export type Module =
  | {
      readonly type: "uri";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const moduleAlternatives: readonly ChoiceAlternative[] = [
  ["uri", "moduleUri", true],
  ["canonical", "moduleCanonical", true],
  ["CodeableConcept", "moduleCodeableConcept", false],
];

/** What guidance was requested */
export const module = (
  guidanceResponse: ReadonlyFhirJson<R4.GuidanceResponse>,
): Module | undefined =>
  choiceValue(guidanceResponse, moduleAlternatives) as Module | undefined;
