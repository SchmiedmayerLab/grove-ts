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

/** A MessageHeader, as the functions of this module take it. */
export type MessageHeader = ReadonlyFhirJson<R4.MessageHeader>;

/** The value of `MessageHeader.event[x]`, one of its alternatives. */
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

/** Code for the event this message represents or link to event definition */
export const event = (
  messageHeader: ReadonlyFhirJson<R4.MessageHeader>,
): Event | undefined =>
  choiceValue(messageHeader, eventAlternatives) as Event | undefined;
