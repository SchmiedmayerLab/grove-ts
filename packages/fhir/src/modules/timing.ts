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

/** A Timing, as the functions of this module take it. */
export type Timing = ReadonlyFhirJson<R4.Timing>;

/** The value of `Timing.repeat.bounds[x]`, one of its alternatives. */
export type RepeatBounds =
  | { readonly type: "Duration"; readonly value: ReadonlyFhirJson<R4.Duration> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const repeatBoundsAlternatives: readonly ChoiceAlternative[] = [
  ["Duration", "boundsDuration", false],
  ["Range", "boundsRange", false],
  ["Period", "boundsPeriod", false],
];

/** Length/Range of lengths, or (Start and/or end) limits */
export const repeatBounds = (
  timingRepeat: ReadonlyFhirJson<R4.TimingRepeat>,
): RepeatBounds | undefined =>
  choiceValue(timingRepeat, repeatBoundsAlternatives) as
    | RepeatBounds
    | undefined;
