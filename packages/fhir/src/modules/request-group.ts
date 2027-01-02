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

/** A RequestGroup, as the functions of this module take it. */
export type RequestGroup = ReadonlyFhirJson<R4.RequestGroup>;

/** The value of `RequestGroup.action.relatedAction.offset[x]`, one of its alternatives. */
export type ActionRelatedActionOffset =
  | { readonly type: "Duration"; readonly value: ReadonlyFhirJson<R4.Duration> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> };

const actionRelatedActionOffsetAlternatives: readonly ChoiceAlternative[] = [
  ["Duration", "offsetDuration", false],
  ["Range", "offsetRange", false],
];

/** Time offset for the relationship */
export const actionRelatedActionOffset = (
  requestGroupActionRelatedAction: ReadonlyFhirJson<R4.RequestGroupActionRelatedAction>,
): ActionRelatedActionOffset | undefined =>
  choiceValue(
    requestGroupActionRelatedAction,
    actionRelatedActionOffsetAlternatives,
  ) as ActionRelatedActionOffset | undefined;

/** The value of `RequestGroup.action.timing[x]`, one of its alternatives. */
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
  requestGroupAction: ReadonlyFhirJson<R4.RequestGroupAction>,
): ActionTiming | undefined =>
  choiceValue(requestGroupAction, actionTimingAlternatives) as
    | ActionTiming
    | undefined;
