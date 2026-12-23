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

/** A CoverageEligibilityResponse, as the functions of this module take it. */
export type CoverageEligibilityResponse =
  ReadonlyFhirJson<R4.CoverageEligibilityResponse>;

/** The value of `CoverageEligibilityResponse.serviced[x]`, one of its alternatives. */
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
  coverageEligibilityResponse: ReadonlyFhirJson<R4.CoverageEligibilityResponse>,
): Serviced | undefined =>
  choiceValue(coverageEligibilityResponse, servicedAlternatives) as
    | Serviced
    | undefined;

/** The value of `CoverageEligibilityResponse.insurance.item.benefit.allowed[x]`, one of its alternatives. */
export type InsuranceItemBenefitAllowed =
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

const insuranceItemBenefitAllowedAlternatives: readonly ChoiceAlternative[] = [
  ["unsignedInt", "allowedUnsignedInt", true],
  ["string", "allowedString", true],
  ["Money", "allowedMoney", false],
];

/** Benefits allowed */
export const insuranceItemBenefitAllowed = (
  coverageEligibilityResponseInsuranceItemBenefit: ReadonlyFhirJson<R4.CoverageEligibilityResponseInsuranceItemBenefit>,
): InsuranceItemBenefitAllowed | undefined =>
  choiceValue(
    coverageEligibilityResponseInsuranceItemBenefit,
    insuranceItemBenefitAllowedAlternatives,
  ) as InsuranceItemBenefitAllowed | undefined;

/** The value of `CoverageEligibilityResponse.insurance.item.benefit.used[x]`, one of its alternatives. */
export type InsuranceItemBenefitUsed =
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

const insuranceItemBenefitUsedAlternatives: readonly ChoiceAlternative[] = [
  ["unsignedInt", "usedUnsignedInt", true],
  ["string", "usedString", true],
  ["Money", "usedMoney", false],
];

/** Benefits used */
export const insuranceItemBenefitUsed = (
  coverageEligibilityResponseInsuranceItemBenefit: ReadonlyFhirJson<R4.CoverageEligibilityResponseInsuranceItemBenefit>,
): InsuranceItemBenefitUsed | undefined =>
  choiceValue(
    coverageEligibilityResponseInsuranceItemBenefit,
    insuranceItemBenefitUsedAlternatives,
  ) as InsuranceItemBenefitUsed | undefined;
