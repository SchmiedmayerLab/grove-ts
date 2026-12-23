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

/** An EventDefinition, as the functions of this module take it. */
export type EventDefinition = ReadonlyFhirJson<R4.EventDefinition>;

/** The value of `EventDefinition.subject[x]`, one of its alternatives. */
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

/** Type of individual the event definition is focused on */
export const subject = (
  eventDefinition: ReadonlyFhirJson<R4.EventDefinition>,
): Subject | undefined =>
  choiceValue(eventDefinition, subjectAlternatives) as Subject | undefined;
