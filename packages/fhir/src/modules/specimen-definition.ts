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

/** A SpecimenDefinition, as the functions of this module take it. */
export type SpecimenDefinition = ReadonlyFhirJson<R4.SpecimenDefinition>;

/** The value of `SpecimenDefinition.typeTested.container.minimumVolume[x]`, one of its alternatives. */
export type TypeTestedContainerMinimumVolume =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const typeTestedContainerMinimumVolumeAlternatives: readonly ChoiceAlternative[] =
  [
    ["Quantity", "minimumVolumeQuantity", false],
    ["string", "minimumVolumeString", true],
  ];

/** Minimum volume */
export const typeTestedContainerMinimumVolume = (
  specimenDefinitionTypeTestedContainer: ReadonlyFhirJson<R4.SpecimenDefinitionTypeTestedContainer>,
): TypeTestedContainerMinimumVolume | undefined =>
  choiceValue(
    specimenDefinitionTypeTestedContainer,
    typeTestedContainerMinimumVolumeAlternatives,
  ) as TypeTestedContainerMinimumVolume | undefined;

/** The value of `SpecimenDefinition.typeTested.container.additive.additive[x]`, one of its alternatives. */
export type TypeTestedContainerAdditiveAdditive =
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const typeTestedContainerAdditiveAdditiveAlternatives: readonly ChoiceAlternative[] =
  [
    ["CodeableConcept", "additiveCodeableConcept", false],
    ["Reference", "additiveReference", false],
  ];

/** Additive associated with container */
export const typeTestedContainerAdditiveAdditive = (
  specimenDefinitionTypeTestedContainerAdditive: ReadonlyFhirJson<R4.SpecimenDefinitionTypeTestedContainerAdditive>,
): TypeTestedContainerAdditiveAdditive | undefined =>
  choiceValue(
    specimenDefinitionTypeTestedContainerAdditive,
    typeTestedContainerAdditiveAdditiveAlternatives,
  ) as TypeTestedContainerAdditiveAdditive | undefined;
