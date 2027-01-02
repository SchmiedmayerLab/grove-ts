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

/** A Media, as the functions of this module take it. */
export type Media = ReadonlyFhirJson<R4.Media>;

/** The value of `Media.created[x]`, one of its alternatives. */
export type Created =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const createdAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "createdDateTime", true],
  ["Period", "createdPeriod", false],
];

/** When Media was collected */
export const created = (
  media: ReadonlyFhirJson<R4.Media>,
): Created | undefined =>
  choiceValue(media, createdAlternatives) as Created | undefined;
