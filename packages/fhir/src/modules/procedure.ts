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

/** A Procedure, as the functions of this module take it. */
export type Procedure = ReadonlyFhirJson<R4.Procedure>;

/** The value of `Procedure.performed[x]`, one of its alternatives. */
export type Performed =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> };

const performedAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "performedDateTime", true],
  ["Period", "performedPeriod", false],
  ["string", "performedString", true],
  ["Age", "performedAge", false],
  ["Range", "performedRange", false],
];

/** When the procedure was performed */
export const performed = (
  procedure: ReadonlyFhirJson<R4.Procedure>,
): Performed | undefined =>
  choiceValue(procedure, performedAlternatives) as Performed | undefined;
