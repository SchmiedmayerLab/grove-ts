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

/** An AllergyIntolerance, as the functions of this module take it. */
export type AllergyIntolerance = ReadonlyFhirJson<R4.AllergyIntolerance>;

/** The value of `AllergyIntolerance.onset[x]`, one of its alternatives. */
export type Onset =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const onsetAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "onsetDateTime", true],
  ["Age", "onsetAge", false],
  ["Period", "onsetPeriod", false],
  ["Range", "onsetRange", false],
  ["string", "onsetString", true],
];

/** When allergy or intolerance was identified */
export const onset = (
  allergyIntolerance: ReadonlyFhirJson<R4.AllergyIntolerance>,
): Onset | undefined =>
  choiceValue(allergyIntolerance, onsetAlternatives) as Onset | undefined;

export * from "./allergy-intolerance.custom.js";
