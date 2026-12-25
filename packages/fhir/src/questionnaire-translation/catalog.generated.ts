//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:translation` after changing the generator or grove-fhir.json.
//

/** One step from an element towards a text: a member, or a selection among its entries. */
export type TranslatableTextStep =
  | string
  | { readonly extension: string }
  | { readonly contained: string }
  | { readonly resolve: "answerValueSet" | "valueCanonical" }
  | { readonly repeat: string }
  | { readonly unless: string }
  | { readonly unlessSystem: string };

/** Where a Questionnaire holds the texts a participant sees. */
export interface TranslatableTextsCatalog {
  /** The Grove FHIR commit the catalog comes from. */
  readonly revision: string;
  readonly translationExtension: string;
  readonly skippedItems: ReadonlyArray<{
    readonly extension: string;
    readonly valueBoolean: boolean;
  }>;
  readonly texts: ReadonlyArray<{
    readonly id: string;
    readonly path: readonly TranslatableTextStep[];
  }>;
}

/** The Grove FHIR catalog of the Questionnaire texts a participant sees. */
export const questionnaireTranslatableTexts: TranslatableTextsCatalog = {
  revision: "9ec7bb431303ee8de54e112c6f237164f9a6a96c",
  translationExtension: "http://hl7.org/fhir/StructureDefinition/translation",
  skippedItems: [
    {
      extension: "http://hl7.org/fhir/StructureDefinition/questionnaire-hidden",
      valueBoolean: true,
    },
  ],
  texts: [
    { id: "title", path: ["title"] },
    { id: "description", path: ["description"] },
    {
      id: "questionnaireConstraintMessage",
      path: [
        {
          extension: "http://hl7.org/fhir/StructureDefinition/targetConstraint",
        },
        { extension: "human" },
        "valueString",
      ],
    },
    { id: "text", path: ["item", "text"] },
    {
      id: "markdownText",
      path: [
        "item",
        "_text",
        {
          extension:
            "http://hl7.org/fhir/StructureDefinition/rendering-markdown",
        },
        "valueMarkdown",
      ],
    },
    { id: "prefix", path: ["item", "prefix"] },
    {
      id: "shortText",
      path: [
        "item",
        {
          extension:
            "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-shortText",
        },
        "valueString",
      ],
    },
    {
      id: "entryFormat",
      path: [
        "item",
        { extension: "http://hl7.org/fhir/StructureDefinition/entryFormat" },
        "valueString",
      ],
    },
    {
      id: "openLabel",
      path: [
        "item",
        {
          extension:
            "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-openLabel",
        },
        "valueString",
      ],
    },
    {
      id: "unit",
      path: [
        "item",
        {
          extension:
            "http://hl7.org/fhir/StructureDefinition/questionnaire-unit",
        },
        "valueCoding",
        { unlessSystem: "http://unitsofmeasure.org" },
        "display",
      ],
    },
    {
      id: "unitOption",
      path: [
        "item",
        {
          extension:
            "http://hl7.org/fhir/StructureDefinition/questionnaire-unitOption",
        },
        "valueCoding",
        { unlessSystem: "http://unitsofmeasure.org" },
        "display",
      ],
    },
    {
      id: "unitValueSetDisplay",
      path: [
        "item",
        {
          extension:
            "http://hl7.org/fhir/StructureDefinition/questionnaire-unitValueSet",
        },
        { resolve: "valueCanonical" },
        { unless: "expansion" },
        "compose",
        "include",
        { unlessSystem: "http://unitsofmeasure.org" },
        "concept",
        "display",
      ],
    },
    {
      id: "unitValueSetExpansionDisplay",
      path: [
        "item",
        {
          extension:
            "http://hl7.org/fhir/StructureDefinition/questionnaire-unitValueSet",
        },
        { resolve: "valueCanonical" },
        "expansion",
        { repeat: "contains" },
        { unlessSystem: "http://unitsofmeasure.org" },
        "display",
      ],
    },
    {
      id: "constraintMessage",
      path: [
        "item",
        {
          extension: "http://hl7.org/fhir/StructureDefinition/targetConstraint",
        },
        { extension: "human" },
        "valueString",
      ],
    },
    {
      id: "mediaTitle",
      path: [
        "item",
        {
          extension:
            "http://hl7.org/fhir/uv/sdc/StructureDefinition/sdc-questionnaire-itemMedia",
        },
        "valueAttachment",
        "title",
      ],
    },
    {
      id: "supportLinkLabel",
      path: [
        "item",
        {
          extension:
            "http://hl7.org/fhir/StructureDefinition/questionnaire-supportHyperlink",
        },
        { extension: "label" },
        "valueString",
      ],
    },
    {
      id: "optionDisplay",
      path: [
        "item",
        "answerOption",
        "valueCoding",
        { unlessSystem: "http://unitsofmeasure.org" },
        "display",
      ],
    },
    { id: "optionString", path: ["item", "answerOption", "valueString"] },
    {
      id: "optionPrefix",
      path: [
        "item",
        "answerOption",
        {
          extension:
            "http://hl7.org/fhir/StructureDefinition/questionnaire-optionPrefix",
        },
        "valueString",
      ],
    },
    {
      id: "valueSetDisplay",
      path: [
        "item",
        { resolve: "answerValueSet" },
        { unless: "expansion" },
        "compose",
        "include",
        { unlessSystem: "http://unitsofmeasure.org" },
        "concept",
        "display",
      ],
    },
    {
      id: "valueSetExpansionDisplay",
      path: [
        "item",
        { resolve: "answerValueSet" },
        "expansion",
        { repeat: "contains" },
        { unlessSystem: "http://unitsofmeasure.org" },
        "display",
      ],
    },
  ],
};
