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

/** A PlanDefinition, as the functions of this module take it. */
export type PlanDefinition = ReadonlyFhirJson<R4.PlanDefinition>;

/** The value of `PlanDefinition.subject[x]`, one of its alternatives. */
export type Subject =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const subjectAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "subjectCodeableConcept", false],
  ["Reference", "subjectReference", false],
];

/** Type of individual the plan definition is focused on */
export const subject = (
  planDefinition: ReadonlyFhirJson<R4.PlanDefinition>,
): Subject | undefined =>
  choiceValue(planDefinition, subjectAlternatives) as Subject | undefined;

/** The value of `PlanDefinition.goal.target.detail[x]`, one of its alternatives. */
export type GoalTargetDetail =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const goalTargetDetailAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "detailQuantity", false],
  ["Range", "detailRange", false],
  ["CodeableConcept", "detailCodeableConcept", false],
];

/** The target value to be achieved */
export const goalTargetDetail = (
  planDefinitionGoalTarget: ReadonlyFhirJson<R4.PlanDefinitionGoalTarget>,
): GoalTargetDetail | undefined =>
  choiceValue(planDefinitionGoalTarget, goalTargetDetailAlternatives) as
    | GoalTargetDetail
    | undefined;

/** The value of `PlanDefinition.action.subject[x]`, one of its alternatives. */
export type ActionSubject =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const actionSubjectAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "subjectCodeableConcept", false],
  ["Reference", "subjectReference", false],
];

/** Type of individual the action is focused on */
export const actionSubject = (
  planDefinitionAction: ReadonlyFhirJson<R4.PlanDefinitionAction>,
): ActionSubject | undefined =>
  choiceValue(planDefinitionAction, actionSubjectAlternatives) as
    | ActionSubject
    | undefined;

/** The value of `PlanDefinition.action.relatedAction.offset[x]`, one of its alternatives. */
export type ActionRelatedActionOffset =
  | { readonly type: "Duration"; readonly value: ReadonlyFhirJson<R4.Duration> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> };

const actionRelatedActionOffsetAlternatives: readonly ChoiceAlternative[] = [
  ["Duration", "offsetDuration", false],
  ["Range", "offsetRange", false],
];

/** Time offset for the relationship */
export const actionRelatedActionOffset = (
  planDefinitionActionRelatedAction: ReadonlyFhirJson<R4.PlanDefinitionActionRelatedAction>,
): ActionRelatedActionOffset | undefined =>
  choiceValue(
    planDefinitionActionRelatedAction,
    actionRelatedActionOffsetAlternatives,
  ) as ActionRelatedActionOffset | undefined;

/** The value of `PlanDefinition.action.timing[x]`, one of its alternatives. */
export type ActionTiming =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Duration"; readonly value: ReadonlyFhirJson<R4.Duration> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> };

const actionTimingAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "timingDateTime", true],
  ["Age", "timingAge", false],
  ["Period", "timingPeriod", false],
  ["Duration", "timingDuration", false],
  ["Range", "timingRange", false],
  ["Timing", "timingTiming", false],
];

/** When the action should take place */
export const actionTiming = (
  planDefinitionAction: ReadonlyFhirJson<R4.PlanDefinitionAction>,
): ActionTiming | undefined =>
  choiceValue(planDefinitionAction, actionTimingAlternatives) as
    | ActionTiming
    | undefined;

/** The value of `PlanDefinition.action.definition[x]`, one of its alternatives. */
export type ActionDefinition =
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "uri";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const actionDefinitionAlternatives: readonly ChoiceAlternative[] = [
  ["canonical", "definitionCanonical", true],
  ["uri", "definitionUri", true],
];

/** Description of the activity to be performed */
export const actionDefinition = (
  planDefinitionAction: ReadonlyFhirJson<R4.PlanDefinitionAction>,
): ActionDefinition | undefined =>
  choiceValue(planDefinitionAction, actionDefinitionAlternatives) as
    | ActionDefinition
    | undefined;
