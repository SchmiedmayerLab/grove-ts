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

/** A QuestionnaireResponse, as the functions of this module take it. */
export type QuestionnaireResponse = ReadonlyFhirJson<R4.QuestionnaireResponse>;

/** The value of `QuestionnaireResponse.item.answer.value[x]`, one of its alternatives. */
export type ItemAnswerValue =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "decimal";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "time";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "uri";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | { readonly type: "Coding"; readonly value: ReadonlyFhirJson<R4.Coding> }
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const itemAnswerValueAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "valueBoolean", true],
  ["decimal", "valueDecimal", true],
  ["integer", "valueInteger", true],
  ["date", "valueDate", true],
  ["dateTime", "valueDateTime", true],
  ["time", "valueTime", true],
  ["string", "valueString", true],
  ["uri", "valueUri", true],
  ["Attachment", "valueAttachment", false],
  ["Coding", "valueCoding", false],
  ["Quantity", "valueQuantity", false],
  ["Reference", "valueReference", false],
];

/** Single-valued answer to the question */
export const itemAnswerValue = (
  questionnaireResponseItemAnswer: ReadonlyFhirJson<R4.QuestionnaireResponseItemAnswer>,
): ItemAnswerValue | undefined =>
  choiceValue(questionnaireResponseItemAnswer, itemAnswerValueAlternatives) as
    | ItemAnswerValue
    | undefined;

export * from "./questionnaire-response.custom.js";
