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

/** A TriggerDefinition, as the functions of this module take it. */
export type TriggerDefinition = ReadonlyFhirJson<R4.TriggerDefinition>;

/** The value of `TriggerDefinition.timing[x]`, one of its alternatives. */
export type Timing =
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const timingAlternatives: readonly ChoiceAlternative[] = [
  ["Timing", "timingTiming", false],
  ["Reference", "timingReference", false],
  ["date", "timingDate", true],
  ["dateTime", "timingDateTime", true],
];

/** Timing of the event */
export const timing = (
  triggerDefinition: ReadonlyFhirJson<R4.TriggerDefinition>,
): Timing | undefined =>
  choiceValue(triggerDefinition, timingAlternatives) as Timing | undefined;
