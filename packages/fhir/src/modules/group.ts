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

/** A Group, as the functions of this module take it. */
export type Group = ReadonlyFhirJson<R4.Group>;

/** The value of `Group.characteristic.value[x]`, one of its alternatives. */
export type CharacteristicValue =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const characteristicValueAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "valueCodeableConcept", false],
  ["boolean", "valueBoolean", true],
  ["Quantity", "valueQuantity", false],
  ["Range", "valueRange", false],
  ["Reference", "valueReference", false],
];

/** Value held by characteristic */
export const characteristicValue = (
  groupCharacteristic: ReadonlyFhirJson<R4.GroupCharacteristic>,
): CharacteristicValue | undefined =>
  choiceValue(groupCharacteristic, characteristicValueAlternatives) as
    | CharacteristicValue
    | undefined;
