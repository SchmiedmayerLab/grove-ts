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

/** A MedicationKnowledge, as the functions of this module take it. */
export type MedicationKnowledge = ReadonlyFhirJson<R4.MedicationKnowledge>;

/** The value of `MedicationKnowledge.ingredient.item[x]`, one of its alternatives. */
export type IngredientItem =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const ingredientItemAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "itemCodeableConcept", false],
  ["Reference", "itemReference", false],
];

/** Medication(s) or substance(s) contained in the medication */
export const ingredientItem = (
  medicationKnowledgeIngredient: ReadonlyFhirJson<R4.MedicationKnowledgeIngredient>,
): IngredientItem | undefined =>
  choiceValue(medicationKnowledgeIngredient, ingredientItemAlternatives) as
    | IngredientItem
    | undefined;

/** The value of `MedicationKnowledge.administrationGuidelines.indication[x]`, one of its alternatives. */
export type AdministrationGuidelinesIndication =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const administrationGuidelinesIndicationAlternatives: readonly ChoiceAlternative[] =
  [
    ["CodeableConcept", "indicationCodeableConcept", false],
    ["Reference", "indicationReference", false],
  ];

/** Indication for use that apply to the specific administration guidelines */
export const administrationGuidelinesIndication = (
  medicationKnowledgeAdministrationGuidelines: ReadonlyFhirJson<R4.MedicationKnowledgeAdministrationGuidelines>,
): AdministrationGuidelinesIndication | undefined =>
  choiceValue(
    medicationKnowledgeAdministrationGuidelines,
    administrationGuidelinesIndicationAlternatives,
  ) as AdministrationGuidelinesIndication | undefined;

/** The value of `MedicationKnowledge.administrationGuidelines.patientCharacteristics.characteristic[x]`, one of its alternatives. */
export type AdministrationGuidelinesPatientCharacteristicsCharacteristic =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Quantity";
      readonly value: ReadonlyFhirJson<R4.Quantity>;
    };

const administrationGuidelinesPatientCharacteristicsCharacteristicAlternatives: readonly ChoiceAlternative[] =
  [
    ["CodeableConcept", "characteristicCodeableConcept", false],
    ["Quantity", "characteristicQuantity", false],
  ];

/** Specific characteristic that is relevant to the administration guideline */
export const administrationGuidelinesPatientCharacteristicsCharacteristic = (
  medicationKnowledgeAdministrationGuidelinesPatientCharacteristics: ReadonlyFhirJson<R4.MedicationKnowledgeAdministrationGuidelinesPatientCharacteristics>,
): AdministrationGuidelinesPatientCharacteristicsCharacteristic | undefined =>
  choiceValue(
    medicationKnowledgeAdministrationGuidelinesPatientCharacteristics,
    administrationGuidelinesPatientCharacteristicsCharacteristicAlternatives,
  ) as AdministrationGuidelinesPatientCharacteristicsCharacteristic | undefined;

/** The value of `MedicationKnowledge.drugCharacteristic.value[x]`, one of its alternatives. */
export type DrugCharacteristicValue =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | {
      readonly type: "base64Binary";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const drugCharacteristicValueAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "valueCodeableConcept", false],
  ["string", "valueString", true],
  ["Quantity", "valueQuantity", false],
  ["base64Binary", "valueBase64Binary", true],
];

/** Description of the characteristic */
export const drugCharacteristicValue = (
  medicationKnowledgeDrugCharacteristic: ReadonlyFhirJson<R4.MedicationKnowledgeDrugCharacteristic>,
): DrugCharacteristicValue | undefined =>
  choiceValue(
    medicationKnowledgeDrugCharacteristic,
    drugCharacteristicValueAlternatives,
  ) as DrugCharacteristicValue | undefined;
