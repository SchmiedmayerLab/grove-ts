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

/** A Dosage, as the functions of this module take it. */
export type Dosage = ReadonlyFhirJson<R4.Dosage>;

/** The value of `Dosage.asNeeded[x]`, one of its alternatives. */
export type AsNeeded =
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const asNeededAlternatives: readonly ChoiceAlternative[] = [
  ["boolean", "asNeededBoolean", true],
  ["CodeableConcept", "asNeededCodeableConcept", false],
];

/** Take "as needed" (for x) */
export const asNeeded = (
  dosage: ReadonlyFhirJson<R4.Dosage>,
): AsNeeded | undefined =>
  choiceValue(dosage, asNeededAlternatives) as AsNeeded | undefined;

/** The value of `Dosage.doseAndRate.dose[x]`, one of its alternatives. */
export type DoseAndRateDose =
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "Quantity";
      readonly value: ReadonlyFhirJson<R4.Quantity>;
    };

const doseAndRateDoseAlternatives: readonly ChoiceAlternative[] = [
  ["Range", "doseRange", false],
  ["Quantity", "doseQuantity", false],
];

/** Amount of medication per dose */
export const doseAndRateDose = (
  dosageDoseAndRate: ReadonlyFhirJson<R4.DosageDoseAndRate>,
): DoseAndRateDose | undefined =>
  choiceValue(dosageDoseAndRate, doseAndRateDoseAlternatives) as
    | DoseAndRateDose
    | undefined;

/** The value of `Dosage.doseAndRate.rate[x]`, one of its alternatives. */
export type DoseAndRateRate =
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | {
      readonly type: "Quantity";
      readonly value: ReadonlyFhirJson<R4.Quantity>;
    };

const doseAndRateRateAlternatives: readonly ChoiceAlternative[] = [
  ["Ratio", "rateRatio", false],
  ["Range", "rateRange", false],
  ["Quantity", "rateQuantity", false],
];

/** Amount of medication per unit of time */
export const doseAndRateRate = (
  dosageDoseAndRate: ReadonlyFhirJson<R4.DosageDoseAndRate>,
): DoseAndRateRate | undefined =>
  choiceValue(dosageDoseAndRate, doseAndRateRateAlternatives) as
    | DoseAndRateRate
    | undefined;
