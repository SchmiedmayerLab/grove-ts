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

/** A Goal, as the functions of this module take it. */
export type Goal = ReadonlyFhirJson<R4.Goal>;

/** The value of `Goal.start[x]`, one of its alternatives. */
export type Start =
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const startAlternatives: readonly ChoiceAlternative[] = [
  ["date", "startDate", true],
  ["CodeableConcept", "startCodeableConcept", false],
];

/** When goal pursuit begins */
export const start = (goal: ReadonlyFhirJson<R4.Goal>): Start | undefined =>
  choiceValue(goal, startAlternatives) as Start | undefined;

/** The value of `Goal.target.detail[x]`, one of its alternatives. */
export type TargetDetail =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> };

const targetDetailAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "detailQuantity", false],
  ["Range", "detailRange", false],
  ["CodeableConcept", "detailCodeableConcept", false],
  ["string", "detailString", true],
  ["boolean", "detailBoolean", true],
  ["integer", "detailInteger", true],
  ["Ratio", "detailRatio", false],
];

/** The target value to be achieved */
export const targetDetail = (
  goalTarget: ReadonlyFhirJson<R4.GoalTarget>,
): TargetDetail | undefined =>
  choiceValue(goalTarget, targetDetailAlternatives) as TargetDetail | undefined;

/** The value of `Goal.target.due[x]`, one of its alternatives. */
export type TargetDue =
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "Duration";
      readonly value: ReadonlyFhirJson<R4.Duration>;
    };

const targetDueAlternatives: readonly ChoiceAlternative[] = [
  ["date", "dueDate", true],
  ["Duration", "dueDuration", false],
];

/** Reach goal on or before */
export const targetDue = (
  goalTarget: ReadonlyFhirJson<R4.GoalTarget>,
): TargetDue | undefined =>
  choiceValue(goalTarget, targetDueAlternatives) as TargetDue | undefined;
