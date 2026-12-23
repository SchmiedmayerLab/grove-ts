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

/** A FamilyMemberHistory, as the functions of this module take it. */
export type FamilyMemberHistory = ReadonlyFhirJson<R4.FamilyMemberHistory>;

/** The value of `FamilyMemberHistory.born[x]`, one of its alternatives. */
export type Born =
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const bornAlternatives: readonly ChoiceAlternative[] = [
  ["Period", "bornPeriod", false],
  ["date", "bornDate", true],
  ["string", "bornString", true],
];

/** (approximate) date of birth */
export const born = (
  familyMemberHistory: ReadonlyFhirJson<R4.FamilyMemberHistory>,
): Born | undefined =>
  choiceValue(familyMemberHistory, bornAlternatives) as Born | undefined;

/** The value of `FamilyMemberHistory.age[x]`, one of its alternatives. */
export type Age =
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const ageAlternatives: readonly ChoiceAlternative[] = [
  ["Age", "ageAge", false],
  ["Range", "ageRange", false],
  ["string", "ageString", true],
];

/** (approximate) age */
export const age = (
  familyMemberHistory: ReadonlyFhirJson<R4.FamilyMemberHistory>,
): Age | undefined =>
  choiceValue(familyMemberHistory, ageAlternatives) as Age | undefined;

/** The value of `FamilyMemberHistory.deceased[x]`, one of its alternatives. */
export type Deceased =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const deceasedAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "deceasedBoolean", true],
  ["Age", "deceasedAge", false],
  ["Range", "deceasedRange", false],
  ["date", "deceasedDate", true],
  ["string", "deceasedString", true],
];

/** Dead? How old/when? */
export const deceased = (
  familyMemberHistory: ReadonlyFhirJson<R4.FamilyMemberHistory>,
): Deceased | undefined =>
  choiceValue(familyMemberHistory, deceasedAlternatives) as
    | Deceased
    | undefined;

/** The value of `FamilyMemberHistory.condition.onset[x]`, one of its alternatives. */
export type ConditionOnset =
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const conditionOnsetAlternatives: readonly ChoiceAlternative[] = [
  ["Age", "onsetAge", false],
  ["Range", "onsetRange", false],
  ["Period", "onsetPeriod", false],
  ["string", "onsetString", true],
];

/** When condition first manifested */
export const conditionOnset = (
  familyMemberHistoryCondition: ReadonlyFhirJson<R4.FamilyMemberHistoryCondition>,
): ConditionOnset | undefined =>
  choiceValue(familyMemberHistoryCondition, conditionOnsetAlternatives) as
    | ConditionOnset
    | undefined;
