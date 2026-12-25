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

/** A ClaimResponse, as the functions of this module take it. */
export type ClaimResponse = ReadonlyFhirJson<R4.ClaimResponse>;

/** The value of `ClaimResponse.addItem.serviced[x]`, one of its alternatives. */
export type AddItemServiced =
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const addItemServicedAlternatives: readonly ChoiceAlternative[] = [
  ["date", "servicedDate", true],
  ["Period", "servicedPeriod", false],
];

/** Date or dates of service or product delivery */
export const addItemServiced = (
  claimResponseAddItem: ReadonlyFhirJson<R4.ClaimResponseAddItem>,
): AddItemServiced | undefined =>
  choiceValue(claimResponseAddItem, addItemServicedAlternatives) as
    | AddItemServiced
    | undefined;

/** The value of `ClaimResponse.addItem.location[x]`, one of its alternatives. */
export type AddItemLocation =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | { readonly type: "Address"; readonly value: ReadonlyFhirJson<R4.Address> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const addItemLocationAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "locationCodeableConcept", false],
  ["Address", "locationAddress", false],
  ["Reference", "locationReference", false],
];

/** Place of service or where product was supplied */
export const addItemLocation = (
  claimResponseAddItem: ReadonlyFhirJson<R4.ClaimResponseAddItem>,
): AddItemLocation | undefined =>
  choiceValue(claimResponseAddItem, addItemLocationAlternatives) as
    | AddItemLocation
    | undefined;
