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

/** A Specimen, as the functions of this module take it. */
export type Specimen = ReadonlyFhirJson<R4.Specimen>;

/** The value of `Specimen.collection.collected[x]`, one of its alternatives. */
export type CollectionCollected =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const collectionCollectedAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "collectedDateTime", true],
  ["Period", "collectedPeriod", false],
];

/** Collection time */
export const collectionCollected = (
  specimenCollection: ReadonlyFhirJson<R4.SpecimenCollection>,
): CollectionCollected | undefined =>
  choiceValue(specimenCollection, collectionCollectedAlternatives) as
    | CollectionCollected
    | undefined;

/** The value of `Specimen.collection.fastingStatus[x]`, one of its alternatives. */
export type CollectionFastingStatus =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Duration";
      readonly value: ReadonlyFhirJson<R4.Duration>;
    };

const collectionFastingStatusAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "fastingStatusCodeableConcept", false],
  ["Duration", "fastingStatusDuration", false],
];

/** Whether or how long patient abstained from food and/or drink */
export const collectionFastingStatus = (
  specimenCollection: ReadonlyFhirJson<R4.SpecimenCollection>,
): CollectionFastingStatus | undefined =>
  choiceValue(specimenCollection, collectionFastingStatusAlternatives) as
    | CollectionFastingStatus
    | undefined;

/** The value of `Specimen.processing.time[x]`, one of its alternatives. */
export type ProcessingTime =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const processingTimeAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "timeDateTime", true],
  ["Period", "timePeriod", false],
];

/** Date and time of specimen processing */
export const processingTime = (
  specimenProcessing: ReadonlyFhirJson<R4.SpecimenProcessing>,
): ProcessingTime | undefined =>
  choiceValue(specimenProcessing, processingTimeAlternatives) as
    | ProcessingTime
    | undefined;

/** The value of `Specimen.container.additive[x]`, one of its alternatives. */
export type ContainerAdditive =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const containerAdditiveAlternatives: readonly ChoiceAlternative[] = [
  ["CodeableConcept", "additiveCodeableConcept", false],
  ["Reference", "additiveReference", false],
];

/** Additive associated with container */
export const containerAdditive = (
  specimenContainer: ReadonlyFhirJson<R4.SpecimenContainer>,
): ContainerAdditive | undefined =>
  choiceValue(specimenContainer, containerAdditiveAlternatives) as
    | ContainerAdditive
    | undefined;
