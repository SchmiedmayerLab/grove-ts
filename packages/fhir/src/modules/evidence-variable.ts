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

/** An EvidenceVariable, as the functions of this module take it. */
export type EvidenceVariable = ReadonlyFhirJson<R4.EvidenceVariable>;

/** The value of `EvidenceVariable.characteristic.definition[x]`, one of its alternatives. */
export type CharacteristicDefinition =
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Expression";
      readonly value: ReadonlyFhirJson<R4.Expression>;
    }
  | {
      readonly type: "DataRequirement";
      readonly value: ReadonlyFhirJson<R4.DataRequirement>;
    }
  | {
      readonly type: "TriggerDefinition";
      readonly value: ReadonlyFhirJson<R4.TriggerDefinition>;
    };

const characteristicDefinitionAlternatives: readonly ChoiceAlternative[] = [
  ["Reference", "definitionReference", false],
  ["canonical", "definitionCanonical", true],
  ["CodeableConcept", "definitionCodeableConcept", false],
  ["Expression", "definitionExpression", false],
  ["DataRequirement", "definitionDataRequirement", false],
  ["TriggerDefinition", "definitionTriggerDefinition", false],
];

/** What code or expression defines members? */
export const characteristicDefinition = (
  evidenceVariableCharacteristic: ReadonlyFhirJson<R4.EvidenceVariableCharacteristic>,
): CharacteristicDefinition | undefined =>
  choiceValue(
    evidenceVariableCharacteristic,
    characteristicDefinitionAlternatives,
  ) as CharacteristicDefinition | undefined;

/** The value of `EvidenceVariable.characteristic.participantEffective[x]`, one of its alternatives. */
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
  evidenceVariableCharacteristic: ReadonlyFhirJson<R4.EvidenceVariableCharacteristic>,
): CharacteristicParticipantEffective | undefined =>
  choiceValue(
    evidenceVariableCharacteristic,
    characteristicParticipantEffectiveAlternatives,
  ) as CharacteristicParticipantEffective | undefined;
