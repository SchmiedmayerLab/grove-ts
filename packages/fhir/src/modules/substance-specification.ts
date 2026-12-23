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

/** A SubstanceSpecification, as the functions of this module take it. */
export type SubstanceSpecification =
  ReadonlyFhirJson<R4.SubstanceSpecification>;

/** The value of `SubstanceSpecification.moiety.amount[x]`, one of its alternatives. */
export type MoietyAmount =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const moietyAmountAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "amountQuantity", false],
  ["string", "amountString", true],
];

/** Quantitative value for this moiety */
export const moietyAmount = (
  substanceSpecificationMoiety: ReadonlyFhirJson<R4.SubstanceSpecificationMoiety>,
): MoietyAmount | undefined =>
  choiceValue(substanceSpecificationMoiety, moietyAmountAlternatives) as
    | MoietyAmount
    | undefined;

/** The value of `SubstanceSpecification.property.definingSubstance[x]`, one of its alternatives. */
export type PropertyDefiningSubstance =
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const propertyDefiningSubstanceAlternatives: readonly ChoiceAlternative[] = [
  ["Reference", "definingSubstanceReference", false],
  ["CodeableConcept", "definingSubstanceCodeableConcept", false],
];

/** A substance upon which a defining property depends (e.g. for solubility: in water, in alcohol) */
export const propertyDefiningSubstance = (
  substanceSpecificationProperty: ReadonlyFhirJson<R4.SubstanceSpecificationProperty>,
): PropertyDefiningSubstance | undefined =>
  choiceValue(
    substanceSpecificationProperty,
    propertyDefiningSubstanceAlternatives,
  ) as PropertyDefiningSubstance | undefined;

/** The value of `SubstanceSpecification.property.amount[x]`, one of its alternatives. */
export type PropertyAmount =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const propertyAmountAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "amountQuantity", false],
  ["string", "amountString", true],
];

/** Quantitative value for this property */
export const propertyAmount = (
  substanceSpecificationProperty: ReadonlyFhirJson<R4.SubstanceSpecificationProperty>,
): PropertyAmount | undefined =>
  choiceValue(substanceSpecificationProperty, propertyAmountAlternatives) as
    | PropertyAmount
    | undefined;

/** The value of `SubstanceSpecification.relationship.substance[x]`, one of its alternatives. */
export type RelationshipSubstance =
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const relationshipSubstanceAlternatives: readonly ChoiceAlternative[] = [
  ["Reference", "substanceReference", false],
  ["CodeableConcept", "substanceCodeableConcept", false],
];

/** A pointer to another substance, as a resource or just a representational code */
export const relationshipSubstance = (
  substanceSpecificationRelationship: ReadonlyFhirJson<R4.SubstanceSpecificationRelationship>,
): RelationshipSubstance | undefined =>
  choiceValue(
    substanceSpecificationRelationship,
    relationshipSubstanceAlternatives,
  ) as RelationshipSubstance | undefined;

/** The value of `SubstanceSpecification.relationship.amount[x]`, one of its alternatives. */
export type RelationshipAmount =
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const relationshipAmountAlternatives: readonly ChoiceAlternative[] = [
  ["Quantity", "amountQuantity", false],
  ["Range", "amountRange", false],
  ["Ratio", "amountRatio", false],
  ["string", "amountString", true],
];

/** A numeric factor for the relationship, for instance to express that the salt of a substance has some percentage of the active substance in relation to some other */
export const relationshipAmount = (
  substanceSpecificationRelationship: ReadonlyFhirJson<R4.SubstanceSpecificationRelationship>,
): RelationshipAmount | undefined =>
  choiceValue(
    substanceSpecificationRelationship,
    relationshipAmountAlternatives,
  ) as RelationshipAmount | undefined;
