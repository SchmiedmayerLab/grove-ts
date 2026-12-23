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

/** A ResearchElementDefinition, as the functions of this module take it. */
export type ResearchElementDefinition =
  ReadonlyFhirJson<R4.ResearchElementDefinition>;

/** The value of `ResearchElementDefinition.subject[x]`, one of its alternatives. */
export type Subject =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const subjectAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "subjectCodeableConcept", false],
  ["Reference", "subjectReference", false],
];

/** E.g. Patient, Practitioner, RelatedPerson, Organization, Location, Device */
export const subject = (
  researchElementDefinition: ReadonlyFhirJson<R4.ResearchElementDefinition>,
): Subject | undefined =>
  choiceValue(researchElementDefinition, subjectAlternatives) as
    | Subject
    | undefined;

/** The value of `ResearchElementDefinition.characteristic.definition[x]`, one of its alternatives. */
export type CharacteristicDefinition =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "Expression";
      readonly value: ReadonlyFhirJson<R4.Expression>;
    }
  | {
      readonly type: "DataRequirement";
      readonly value: ReadonlyFhirJson<R4.DataRequirement>;
    };

const characteristicDefinitionAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "definitionCodeableConcept", false],
  ["canonical", "definitionCanonical", true],
  ["Expression", "definitionExpression", false],
  ["DataRequirement", "definitionDataRequirement", false],
];

/** What code or expression defines members? */
export const characteristicDefinition = (
  researchElementDefinitionCharacteristic: ReadonlyFhirJson<R4.ResearchElementDefinitionCharacteristic>,
): CharacteristicDefinition | undefined =>
  choiceValue(
    researchElementDefinitionCharacteristic,
    characteristicDefinitionAlternatives,
  ) as CharacteristicDefinition | undefined;

/** The value of `ResearchElementDefinition.characteristic.studyEffective[x]`, one of its alternatives. */
export type CharacteristicStudyEffective =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Duration"; readonly value: ReadonlyFhirJson<R4.Duration> }
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> };

const characteristicStudyEffectiveAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "studyEffectiveDateTime", true],
  ["Period", "studyEffectivePeriod", false],
  ["Duration", "studyEffectiveDuration", false],
  ["Timing", "studyEffectiveTiming", false],
];

/** What time period does the study cover */
export const characteristicStudyEffective = (
  researchElementDefinitionCharacteristic: ReadonlyFhirJson<R4.ResearchElementDefinitionCharacteristic>,
): CharacteristicStudyEffective | undefined =>
  choiceValue(
    researchElementDefinitionCharacteristic,
    characteristicStudyEffectiveAlternatives,
  ) as CharacteristicStudyEffective | undefined;

/** The value of `ResearchElementDefinition.characteristic.participantEffective[x]`, one of its alternatives. */
export type CharacteristicParticipantEffective =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Duration"; readonly value: ReadonlyFhirJson<R4.Duration> }
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> };

const characteristicParticipantEffectiveAlternatives: readonly ChoiceAlternative[] =
  [
    ["dateTime", "participantEffectiveDateTime", true],
    ["Period", "participantEffectivePeriod", false],
    ["Duration", "participantEffectiveDuration", false],
    ["Timing", "participantEffectiveTiming", false],
  ];

/** What time period do participants cover */
export const characteristicParticipantEffective = (
  researchElementDefinitionCharacteristic: ReadonlyFhirJson<R4.ResearchElementDefinitionCharacteristic>,
): CharacteristicParticipantEffective | undefined =>
  choiceValue(
    researchElementDefinitionCharacteristic,
    characteristicParticipantEffectiveAlternatives,
  ) as CharacteristicParticipantEffective | undefined;
