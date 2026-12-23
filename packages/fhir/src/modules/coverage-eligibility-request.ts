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

/** A CoverageEligibilityRequest, as the functions of this module take it. */
export type CoverageEligibilityRequest =
  ReadonlyFhirJson<R4.CoverageEligibilityRequest>;

/** The value of `CoverageEligibilityRequest.serviced[x]`, one of its alternatives. */
export type Serviced =
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const servicedAlternatives: readonly ChoiceAlternative[] = [
  ["date", "servicedDate", true],
  ["Period", "servicedPeriod", false],
];

/** Estimated date or dates of service */
export const serviced = (
  coverageEligibilityRequest: ReadonlyFhirJson<R4.CoverageEligibilityRequest>,
): Serviced | undefined =>
  choiceValue(coverageEligibilityRequest, servicedAlternatives) as
    | Serviced
    | undefined;

/** The value of `CoverageEligibilityRequest.item.diagnosis.diagnosis[x]`, one of its alternatives. */
export type ItemDiagnosisDiagnosis =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const itemDiagnosisDiagnosisAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "diagnosisCodeableConcept", false],
  ["Reference", "diagnosisReference", false],
];

/** Nature of illness or problem */
export const itemDiagnosisDiagnosis = (
  coverageEligibilityRequestItemDiagnosis: ReadonlyFhirJson<R4.CoverageEligibilityRequestItemDiagnosis>,
): ItemDiagnosisDiagnosis | undefined =>
  choiceValue(
    coverageEligibilityRequestItemDiagnosis,
    itemDiagnosisDiagnosisAlternatives,
  ) as ItemDiagnosisDiagnosis | undefined;
