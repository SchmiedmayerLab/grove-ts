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

/** A Composition, as the functions of this module take it. */
export type Composition = ReadonlyFhirJson<R4.Composition>;

/** The value of `Composition.relatesTo.target[x]`, one of its alternatives. */
export type RelatesToTarget =
  | {
      readonly type: "Identifier";
      readonly value: ReadonlyFhirJson<R4.Identifier>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const relatesToTargetAlternatives: readonly ChoiceAlternative[] = [
  ["Identifier", "targetIdentifier", false],
  ["Reference", "targetReference", false],
];

/** Target of the relationship */
export const relatesToTarget = (
  compositionRelatesTo: ReadonlyFhirJson<R4.CompositionRelatesTo>,
): RelatesToTarget | undefined =>
  choiceValue(compositionRelatesTo, relatesToTargetAlternatives) as
    | RelatesToTarget
    | undefined;
