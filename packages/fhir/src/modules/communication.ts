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

/** A Communication, as the functions of this module take it. */
export type Communication = ReadonlyFhirJson<R4.Communication>;

/** The value of `Communication.payload.content[x]`, one of its alternatives. */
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
  communicationPayload: ReadonlyFhirJson<R4.CommunicationPayload>,
): PayloadContent | undefined =>
  choiceValue(communicationPayload, payloadContentAlternatives) as
    | PayloadContent
    | undefined;
