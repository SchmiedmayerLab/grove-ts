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

/** A CommunicationRequest, as the functions of this module take it. */
export type CommunicationRequest = ReadonlyFhirJson<R4.CommunicationRequest>;

/** The value of `CommunicationRequest.payload.content[x]`, one of its alternatives. */
export type PayloadContent =
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const payloadContentAlternatives: readonly ChoiceAlternative[] = [
  ["string", "contentString", true],
  ["Attachment", "contentAttachment", false],
  ["Reference", "contentReference", false],
];

/** Message part content */
export const payloadContent = (
  communicationRequestPayload: ReadonlyFhirJson<R4.CommunicationRequestPayload>,
): PayloadContent | undefined =>
  choiceValue(communicationRequestPayload, payloadContentAlternatives) as
    | PayloadContent
    | undefined;

/** The value of `CommunicationRequest.occurrence[x]`, one of its alternatives. */
export type Occurrence =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const occurrenceAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "occurrenceDateTime", true],
  ["Period", "occurrencePeriod", false],
];

/** When scheduled */
export const occurrence = (
  communicationRequest: ReadonlyFhirJson<R4.CommunicationRequest>,
): Occurrence | undefined =>
  choiceValue(communicationRequest, occurrenceAlternatives) as
    | Occurrence
    | undefined;
