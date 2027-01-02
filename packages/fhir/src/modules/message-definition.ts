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

/** A MessageDefinition, as the functions of this module take it. */
export type MessageDefinition = ReadonlyFhirJson<R4.MessageDefinition>;

/** The value of `MessageDefinition.event[x]`, one of its alternatives. */
export type Event =
  | { readonly type: "Coding"; readonly value: ReadonlyFhirJson<R4.Coding> }
  | {
      readonly type: "uri";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const eventAlternatives: readonly ChoiceAlternative[] = [
  ["Coding", "eventCoding", false],
  ["uri", "eventUri", true],
];

/** Event code or link to the EventDefinition */
export const event = (
  messageDefinition: ReadonlyFhirJson<R4.MessageDefinition>,
): Event | undefined =>
  choiceValue(messageDefinition, eventAlternatives) as Event | undefined;
