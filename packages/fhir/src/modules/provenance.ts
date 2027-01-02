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

/** A Provenance, as the functions of this module take it. */
export type Provenance = ReadonlyFhirJson<R4.Provenance>;

/** The value of `Provenance.occurred[x]`, one of its alternatives. */
export type Occurred =
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const occurredAlternatives: readonly ChoiceAlternative[] = [
  ["Period", "occurredPeriod", false],
  ["dateTime", "occurredDateTime", true],
];

/** When the activity occurred */
export const occurred = (
  provenance: ReadonlyFhirJson<R4.Provenance>,
): Occurred | undefined =>
  choiceValue(provenance, occurredAlternatives) as Occurred | undefined;
