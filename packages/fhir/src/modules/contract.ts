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

/** A Contract, as the functions of this module take it. */
export type Contract = ReadonlyFhirJson<R4.Contract>;

/** The value of `Contract.topic[x]`, one of its alternatives. */
export type Topic =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const topicAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "topicCodeableConcept", false],
  ["Reference", "topicReference", false],
];

/** Focus of contract interest */
export const topic = (
  contract: ReadonlyFhirJson<R4.Contract>,
): Topic | undefined =>
  choiceValue(contract, topicAlternatives) as Topic | undefined;

/** The value of `Contract.term.topic[x]`, one of its alternatives. */
export type TermTopic =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const termTopicAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "topicCodeableConcept", false],
  ["Reference", "topicReference", false],
];

/** Term Concern */
export const termTopic = (
  contractTerm: ReadonlyFhirJson<R4.ContractTerm>,
): TermTopic | undefined =>
  choiceValue(contractTerm, termTopicAlternatives) as TermTopic | undefined;

/** The value of `Contract.term.offer.answer.value[x]`, one of its alternatives. */
export type TermOfferAnswerValue =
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

const termOfferAnswerValueAlternatives: readonly ChoiceAlternative[] = [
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

/** The actual answer response */
export const termOfferAnswerValue = (
  contractTermOfferAnswer: ReadonlyFhirJson<R4.ContractTermOfferAnswer>,
): TermOfferAnswerValue | undefined =>
  choiceValue(contractTermOfferAnswer, termOfferAnswerValueAlternatives) as
    | TermOfferAnswerValue
    | undefined;

/** The value of `Contract.term.asset.valuedItem.entity[x]`, one of its alternatives. */
export type TermAssetValuedItemEntity =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const termAssetValuedItemEntityAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "entityCodeableConcept", false],
  ["Reference", "entityReference", false],
];

/** Contract Valued Item Type */
export const termAssetValuedItemEntity = (
  contractTermAssetValuedItem: ReadonlyFhirJson<R4.ContractTermAssetValuedItem>,
): TermAssetValuedItemEntity | undefined =>
  choiceValue(
    contractTermAssetValuedItem,
    termAssetValuedItemEntityAlternatives,
  ) as TermAssetValuedItemEntity | undefined;

/** The value of `Contract.term.action.occurrence[x]`, one of its alternatives. */
export type TermActionOccurrence =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> };

const termActionOccurrenceAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "occurrenceDateTime", true],
  ["Period", "occurrencePeriod", false],
  ["Timing", "occurrenceTiming", false],
];

/** When action happens */
export const termActionOccurrence = (
  contractTermAction: ReadonlyFhirJson<R4.ContractTermAction>,
): TermActionOccurrence | undefined =>
  choiceValue(contractTermAction, termActionOccurrenceAlternatives) as
    | TermActionOccurrence
    | undefined;

/** The value of `Contract.friendly.content[x]`, one of its alternatives. */
export type FriendlyContent =
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const friendlyContentAlternatives: readonly ChoiceAlternative[] = [
  ["Attachment", "contentAttachment", false],
  ["Reference", "contentReference", false],
];

/** Easily comprehended representation of this Contract */
export const friendlyContent = (
  contractFriendly: ReadonlyFhirJson<R4.ContractFriendly>,
): FriendlyContent | undefined =>
  choiceValue(contractFriendly, friendlyContentAlternatives) as
    | FriendlyContent
    | undefined;

/** The value of `Contract.legal.content[x]`, one of its alternatives. */
export type LegalContent =
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const legalContentAlternatives: readonly ChoiceAlternative[] = [
  ["Attachment", "contentAttachment", false],
  ["Reference", "contentReference", false],
];

/** Contract Legal Text */
export const legalContent = (
  contractLegal: ReadonlyFhirJson<R4.ContractLegal>,
): LegalContent | undefined =>
  choiceValue(contractLegal, legalContentAlternatives) as
    | LegalContent
    | undefined;

/** The value of `Contract.rule.content[x]`, one of its alternatives. */
export type RuleContent =
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const ruleContentAlternatives: readonly ChoiceAlternative[] = [
  ["Attachment", "contentAttachment", false],
  ["Reference", "contentReference", false],
];

/** Computable Contract Rules */
export const ruleContent = (
  contractRule: ReadonlyFhirJson<R4.ContractRule>,
): RuleContent | undefined =>
  choiceValue(contractRule, ruleContentAlternatives) as RuleContent | undefined;

/** The value of `Contract.legallyBinding[x]`, one of its alternatives. */
export type LegallyBinding =
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const legallyBindingAlternatives: readonly ChoiceAlternative[] = [
  ["Attachment", "legallyBindingAttachment", false],
  ["Reference", "legallyBindingReference", false],
];

/** Binding Contract */
export const legallyBinding = (
  contract: ReadonlyFhirJson<R4.Contract>,
): LegallyBinding | undefined =>
  choiceValue(contract, legallyBindingAlternatives) as
    | LegallyBinding
    | undefined;
