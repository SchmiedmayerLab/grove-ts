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

/** A SubstanceReferenceInformation, as the functions of this module take it. */
export type SubstanceReferenceInformation =
  ReadonlyFhirJson<R4.SubstanceReferenceInformation>;

/** The value of `SubstanceReferenceInformation.target.amount[x]`, one of its alternatives. */
export type TargetAmount =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const targetAmountAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "amountQuantity", false],
  ["Range", "amountRange", false],
  ["string", "amountString", true],
];

/** Todo */
export const targetAmount = (
  substanceReferenceInformationTarget: ReadonlyFhirJson<R4.SubstanceReferenceInformationTarget>,
): TargetAmount | undefined =>
  choiceValue(substanceReferenceInformationTarget, targetAmountAlternatives) as
    | TargetAmount
    | undefined;
