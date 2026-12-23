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

/** An UsageContext, as the functions of this module take it. */
export type UsageContext = ReadonlyFhirJson<R4.UsageContext>;

/** The value of `UsageContext.value[x]`, one of its alternatives. */
export type Value =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const valueAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "valueCodeableConcept", false],
  ["Quantity", "valueQuantity", false],
  ["Range", "valueRange", false],
  ["Reference", "valueReference", false],
];

/** Value that defines the context */
export const value = (
  usageContext: ReadonlyFhirJson<R4.UsageContext>,
): Value | undefined =>
  choiceValue(usageContext, valueAlternatives) as Value | undefined;
