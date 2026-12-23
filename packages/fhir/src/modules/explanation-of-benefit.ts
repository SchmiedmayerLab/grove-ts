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

/** An ExplanationOfBenefit, as the functions of this module take it. */
export type ExplanationOfBenefit = ReadonlyFhirJson<R4.ExplanationOfBenefit>;

/** The value of `ExplanationOfBenefit.supportingInfo.timing[x]`, one of its alternatives. */
export type SupportingInfoTiming =
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const supportingInfoTimingAlternatives: readonly ChoiceAlternative[] = [
  ["date", "timingDate", true],
  ["Period", "timingPeriod", false],
];

/** When it occurred */
export const supportingInfoTiming = (
  explanationOfBenefitSupportingInfo: ReadonlyFhirJson<R4.ExplanationOfBenefitSupportingInfo>,
): SupportingInfoTiming | undefined =>
  choiceValue(
    explanationOfBenefitSupportingInfo,
    supportingInfoTimingAlternatives,
  ) as SupportingInfoTiming | undefined;

/** The value of `ExplanationOfBenefit.supportingInfo.value[x]`, one of its alternatives. */
export type SupportingInfoValue =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const supportingInfoValueAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "valueBoolean", true],
  ["string", "valueString", true],
  ["Quantity", "valueQuantity", false],
  ["Attachment", "valueAttachment", false],
  ["Reference", "valueReference", false],
];

/** Data to be provided */
export const supportingInfoValue = (
  explanationOfBenefitSupportingInfo: ReadonlyFhirJson<R4.ExplanationOfBenefitSupportingInfo>,
): SupportingInfoValue | undefined =>
  choiceValue(
    explanationOfBenefitSupportingInfo,
    supportingInfoValueAlternatives,
  ) as SupportingInfoValue | undefined;

/** The value of `ExplanationOfBenefit.diagnosis.diagnosis[x]`, one of its alternatives. */
export type DiagnosisDiagnosis =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const diagnosisDiagnosisAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "diagnosisCodeableConcept", false],
  ["Reference", "diagnosisReference", false],
];

/** Nature of illness or problem */
export const diagnosisDiagnosis = (
  explanationOfBenefitDiagnosis: ReadonlyFhirJson<R4.ExplanationOfBenefitDiagnosis>,
): DiagnosisDiagnosis | undefined =>
  choiceValue(explanationOfBenefitDiagnosis, diagnosisDiagnosisAlternatives) as
    | DiagnosisDiagnosis
    | undefined;

/** The value of `ExplanationOfBenefit.procedure.procedure[x]`, one of its alternatives. */
export type ProcedureProcedure =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const procedureProcedureAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "procedureCodeableConcept", false],
  ["Reference", "procedureReference", false],
];

/** Specific clinical procedure */
export const procedureProcedure = (
  explanationOfBenefitProcedure: ReadonlyFhirJson<R4.ExplanationOfBenefitProcedure>,
): ProcedureProcedure | undefined =>
  choiceValue(explanationOfBenefitProcedure, procedureProcedureAlternatives) as
    | ProcedureProcedure
    | undefined;

/** The value of `ExplanationOfBenefit.accident.location[x]`, one of its alternatives. */
export type AccidentLocation =
  | { readonly type: "Address"; readonly value: ReadonlyFhirJson<R4.Address> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const accidentLocationAlternatives: readonly ChoiceAlternative[] = [
  ["Address", "locationAddress", false],
  ["Reference", "locationReference", false],
];

/** Where the event occurred */
export const accidentLocation = (
  explanationOfBenefitAccident: ReadonlyFhirJson<R4.ExplanationOfBenefitAccident>,
): AccidentLocation | undefined =>
  choiceValue(explanationOfBenefitAccident, accidentLocationAlternatives) as
    | AccidentLocation
    | undefined;

/** The value of `ExplanationOfBenefit.item.serviced[x]`, one of its alternatives. */
export type ItemServiced =
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const itemServicedAlternatives: readonly ChoiceAlternative[] = [
  ["date", "servicedDate", true],
  ["Period", "servicedPeriod", false],
];

/** Date or dates of service or product delivery */
export const itemServiced = (
  explanationOfBenefitItem: ReadonlyFhirJson<R4.ExplanationOfBenefitItem>,
): ItemServiced | undefined =>
  choiceValue(explanationOfBenefitItem, itemServicedAlternatives) as
    | ItemServiced
    | undefined;

/** The value of `ExplanationOfBenefit.item.location[x]`, one of its alternatives. */
export type ItemLocation =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | { readonly type: "Address"; readonly value: ReadonlyFhirJson<R4.Address> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const itemLocationAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "locationCodeableConcept", false],
  ["Address", "locationAddress", false],
  ["Reference", "locationReference", false],
];

/** Place of service or where product was supplied */
export const itemLocation = (
  explanationOfBenefitItem: ReadonlyFhirJson<R4.ExplanationOfBenefitItem>,
): ItemLocation | undefined =>
  choiceValue(explanationOfBenefitItem, itemLocationAlternatives) as
    | ItemLocation
    | undefined;

/** The value of `ExplanationOfBenefit.addItem.serviced[x]`, one of its alternatives. */
export type AddItemServiced =
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const addItemServicedAlternatives: readonly ChoiceAlternative[] = [
  ["date", "servicedDate", true],
  ["Period", "servicedPeriod", false],
];

/** Date or dates of service or product delivery */
export const addItemServiced = (
  explanationOfBenefitAddItem: ReadonlyFhirJson<R4.ExplanationOfBenefitAddItem>,
): AddItemServiced | undefined =>
  choiceValue(explanationOfBenefitAddItem, addItemServicedAlternatives) as
    | AddItemServiced
    | undefined;

/** The value of `ExplanationOfBenefit.addItem.location[x]`, one of its alternatives. */
export type AddItemLocation =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | { readonly type: "Address"; readonly value: ReadonlyFhirJson<R4.Address> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const addItemLocationAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "locationCodeableConcept", false],
  ["Address", "locationAddress", false],
  ["Reference", "locationReference", false],
];

/** Place of service or where product was supplied */
export const addItemLocation = (
  explanationOfBenefitAddItem: ReadonlyFhirJson<R4.ExplanationOfBenefitAddItem>,
): AddItemLocation | undefined =>
  choiceValue(explanationOfBenefitAddItem, addItemLocationAlternatives) as
    | AddItemLocation
    | undefined;

/** The value of `ExplanationOfBenefit.benefitBalance.financial.allowed[x]`, one of its alternatives. */
export type BenefitBalanceFinancialAllowed =
  | {
      readonly type: "unsignedInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Money"; readonly value: ReadonlyFhirJson<R4.Money> };

const benefitBalanceFinancialAllowedAlternatives: readonly ChoiceAlternative[] =
  [
    ["unsignedInt", "allowedUnsignedInt", true],
    ["string", "allowedString", true],
    ["Money", "allowedMoney", false],
  ];

/** Benefits allowed */
export const benefitBalanceFinancialAllowed = (
  explanationOfBenefitBenefitBalanceFinancial: ReadonlyFhirJson<R4.ExplanationOfBenefitBenefitBalanceFinancial>,
): BenefitBalanceFinancialAllowed | undefined =>
  choiceValue(
    explanationOfBenefitBenefitBalanceFinancial,
    benefitBalanceFinancialAllowedAlternatives,
  ) as BenefitBalanceFinancialAllowed | undefined;

/** The value of `ExplanationOfBenefit.benefitBalance.financial.used[x]`, one of its alternatives. */
export type BenefitBalanceFinancialUsed =
  | {
      readonly type: "unsignedInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Money"; readonly value: ReadonlyFhirJson<R4.Money> };

const benefitBalanceFinancialUsedAlternatives: readonly ChoiceAlternative[] = [
  ["unsignedInt", "usedUnsignedInt", true],
  ["Money", "usedMoney", false],
];

/** Benefits used */
export const benefitBalanceFinancialUsed = (
  explanationOfBenefitBenefitBalanceFinancial: ReadonlyFhirJson<R4.ExplanationOfBenefitBenefitBalanceFinancial>,
): BenefitBalanceFinancialUsed | undefined =>
  choiceValue(
    explanationOfBenefitBenefitBalanceFinancial,
    benefitBalanceFinancialUsedAlternatives,
  ) as BenefitBalanceFinancialUsed | undefined;

export * from "./explanation-of-benefit.custom.js";
