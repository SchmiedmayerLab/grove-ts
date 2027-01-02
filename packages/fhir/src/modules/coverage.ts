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

/** A Coverage, as the functions of this module take it. */
export type Coverage = ReadonlyFhirJson<R4.Coverage>;

/** The value of `Coverage.costToBeneficiary.value[x]`, one of its alternatives. */
export type CostToBeneficiaryValue =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Money"; readonly value: ReadonlyFhirJson<R4.Money> };

const costToBeneficiaryValueAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "valueQuantity", false],
  ["Money", "valueMoney", false],
];

/** The amount or percentage due from the beneficiary */
export const costToBeneficiaryValue = (
  coverageCostToBeneficiary: ReadonlyFhirJson<R4.CoverageCostToBeneficiary>,
): CostToBeneficiaryValue | undefined =>
  choiceValue(coverageCostToBeneficiary, costToBeneficiaryValueAlternatives) as
    | CostToBeneficiaryValue
    | undefined;
