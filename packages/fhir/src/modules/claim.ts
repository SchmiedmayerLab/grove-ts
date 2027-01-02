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

/** A Claim, as the functions of this module take it. */
export type Claim = ReadonlyFhirJson<R4.Claim>;

/** The value of `Claim.supportingInfo.timing[x]`, one of its alternatives. */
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
  claimSupportingInfo: ReadonlyFhirJson<R4.ClaimSupportingInfo>,
): SupportingInfoTiming | undefined =>
  choiceValue(claimSupportingInfo, supportingInfoTimingAlternatives) as
    | SupportingInfoTiming
    | undefined;

/** The value of `Claim.supportingInfo.value[x]`, one of its alternatives. */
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
  claimSupportingInfo: ReadonlyFhirJson<R4.ClaimSupportingInfo>,
): SupportingInfoValue | undefined =>
  choiceValue(claimSupportingInfo, supportingInfoValueAlternatives) as
    | SupportingInfoValue
    | undefined;

/** The value of `Claim.diagnosis.diagnosis[x]`, one of its alternatives. */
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
  claimDiagnosis: ReadonlyFhirJson<R4.ClaimDiagnosis>,
): DiagnosisDiagnosis | undefined =>
  choiceValue(claimDiagnosis, diagnosisDiagnosisAlternatives) as
    | DiagnosisDiagnosis
    | undefined;

/** The value of `Claim.procedure.procedure[x]`, one of its alternatives. */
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
  claimProcedure: ReadonlyFhirJson<R4.ClaimProcedure>,
): ProcedureProcedure | undefined =>
  choiceValue(claimProcedure, procedureProcedureAlternatives) as
    | ProcedureProcedure
    | undefined;

/** The value of `Claim.accident.location[x]`, one of its alternatives. */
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
  claimAccident: ReadonlyFhirJson<R4.ClaimAccident>,
): AccidentLocation | undefined =>
  choiceValue(claimAccident, accidentLocationAlternatives) as
    | AccidentLocation
    | undefined;

/** The value of `Claim.item.serviced[x]`, one of its alternatives. */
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
  claimItem: ReadonlyFhirJson<R4.ClaimItem>,
): ItemServiced | undefined =>
  choiceValue(claimItem, itemServicedAlternatives) as ItemServiced | undefined;

/** The value of `Claim.item.location[x]`, one of its alternatives. */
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
  claimItem: ReadonlyFhirJson<R4.ClaimItem>,
): ItemLocation | undefined =>
  choiceValue(claimItem, itemLocationAlternatives) as ItemLocation | undefined;
