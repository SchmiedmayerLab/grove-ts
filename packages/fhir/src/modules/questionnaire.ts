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

/** A Questionnaire, as the functions of this module take it. */
export type Questionnaire = ReadonlyFhirJson<R4.Questionnaire>;

/** The value of `Questionnaire.item.enableWhen.answer[x]`, one of its alternatives. */
export type ItemEnableWhenAnswer =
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
  | { readonly type: "Coding"; readonly value: ReadonlyFhirJson<R4.Coding> }
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const itemEnableWhenAnswerAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "answerBoolean", true],
  ["decimal", "answerDecimal", true],
  ["integer", "answerInteger", true],
  ["date", "answerDate", true],
  ["dateTime", "answerDateTime", true],
  ["time", "answerTime", true],
  ["string", "answerString", true],
  ["Coding", "answerCoding", false],
  ["Quantity", "answerQuantity", false],
  ["Reference", "answerReference", false],
];

/** Value for question comparison based on operator */
export const itemEnableWhenAnswer = (
  questionnaireItemEnableWhen: ReadonlyFhirJson<R4.QuestionnaireItemEnableWhen>,
): ItemEnableWhenAnswer | undefined =>
  choiceValue(questionnaireItemEnableWhen, itemEnableWhenAnswerAlternatives) as
    | ItemEnableWhenAnswer
    | undefined;

/** The value of `Questionnaire.item.answerOption.value[x]`, one of its alternatives. */
export type ItemAnswerOptionValue =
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
      readonly type: "time";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Coding"; readonly value: ReadonlyFhirJson<R4.Coding> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const itemAnswerOptionValueAlternatives: readonly ChoiceAlternative[] = [
  ["integer", "valueInteger", true],
  ["date", "valueDate", true],
  ["time", "valueTime", true],
  ["string", "valueString", true],
  ["Coding", "valueCoding", false],
  ["Reference", "valueReference", false],
];

/** Answer value */
export const itemAnswerOptionValue = (
  questionnaireItemAnswerOption: ReadonlyFhirJson<R4.QuestionnaireItemAnswerOption>,
): ItemAnswerOptionValue | undefined =>
  choiceValue(
    questionnaireItemAnswerOption,
    itemAnswerOptionValueAlternatives,
  ) as ItemAnswerOptionValue | undefined;

/** The value of `Questionnaire.item.initial.value[x]`, one of its alternatives. */
export type ItemInitialValue =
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

const itemInitialValueAlternatives: readonly ChoiceAlternative[] = [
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

/** Actual value for initializing the question */
export const itemInitialValue = (
  questionnaireItemInitial: ReadonlyFhirJson<R4.QuestionnaireItemInitial>,
): ItemInitialValue | undefined =>
  choiceValue(questionnaireItemInitial, itemInitialValueAlternatives) as
    | ItemInitialValue
    | undefined;
