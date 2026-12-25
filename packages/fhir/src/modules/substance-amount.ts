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

/** A SubstanceAmount, as the functions of this module take it. */
export type SubstanceAmount = ReadonlyFhirJson<R4.SubstanceAmount>;

/** The value of `SubstanceAmount.amount[x]`, one of its alternatives. */
export type Amount =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const amountAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "amountQuantity", false],
  ["Range", "amountRange", false],
  ["string", "amountString", true],
];

/** Used to capture quantitative values for a variety of elements. If only limits are given, the arithmetic mean would be the average. If only a single definite value for a given element is given, it would be captured in this field */
export const amount = (
  substanceAmount: ReadonlyFhirJson<R4.SubstanceAmount>,
): Amount | undefined =>
  choiceValue(substanceAmount, amountAlternatives) as Amount | undefined;
