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

/** A Condition, as the functions of this module take it. */
export type Condition = ReadonlyFhirJson<R4.Condition>;

/** The value of `Condition.onset[x]`, one of its alternatives. */
export type Onset =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const onsetAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "onsetDateTime", true],
  ["Age", "onsetAge", false],
  ["Period", "onsetPeriod", false],
  ["Range", "onsetRange", false],
  ["string", "onsetString", true],
];

/** Estimated or actual date, date-time, or age */
export const onset = (
  condition: ReadonlyFhirJson<R4.Condition>,
): Onset | undefined =>
  choiceValue(condition, onsetAlternatives) as Onset | undefined;

/** The value of `Condition.abatement[x]`, one of its alternatives. */
export type Abatement =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const abatementAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "abatementDateTime", true],
  ["Age", "abatementAge", false],
  ["Period", "abatementPeriod", false],
  ["Range", "abatementRange", false],
  ["string", "abatementString", true],
];

/** When in resolution/remission */
export const abatement = (
  condition: ReadonlyFhirJson<R4.Condition>,
): Abatement | undefined =>
  choiceValue(condition, abatementAlternatives) as Abatement | undefined;

export * from "./condition.custom.js";
