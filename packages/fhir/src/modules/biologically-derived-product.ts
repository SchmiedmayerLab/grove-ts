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

/** A BiologicallyDerivedProduct, as the functions of this module take it. */
export type BiologicallyDerivedProduct =
  ReadonlyFhirJson<R4.BiologicallyDerivedProduct>;

/** The value of `BiologicallyDerivedProduct.collection.collected[x]`, one of its alternatives. */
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

/** Time of product collection */
export const collectionCollected = (
  biologicallyDerivedProductCollection: ReadonlyFhirJson<R4.BiologicallyDerivedProductCollection>,
): CollectionCollected | undefined =>
  choiceValue(
    biologicallyDerivedProductCollection,
    collectionCollectedAlternatives,
  ) as CollectionCollected | undefined;

/** The value of `BiologicallyDerivedProduct.processing.time[x]`, one of its alternatives. */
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

/** Time of processing */
export const processingTime = (
  biologicallyDerivedProductProcessing: ReadonlyFhirJson<R4.BiologicallyDerivedProductProcessing>,
): ProcessingTime | undefined =>
  choiceValue(
    biologicallyDerivedProductProcessing,
    processingTimeAlternatives,
  ) as ProcessingTime | undefined;

/** The value of `BiologicallyDerivedProduct.manipulation.time[x]`, one of its alternatives. */
export type ManipulationTime =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const manipulationTimeAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "timeDateTime", true],
  ["Period", "timePeriod", false],
];

/** Time of manipulation */
export const manipulationTime = (
  biologicallyDerivedProductManipulation: ReadonlyFhirJson<R4.BiologicallyDerivedProductManipulation>,
): ManipulationTime | undefined =>
  choiceValue(
    biologicallyDerivedProductManipulation,
    manipulationTimeAlternatives,
  ) as ManipulationTime | undefined;
