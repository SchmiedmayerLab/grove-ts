//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { readFileSync } from "node:fs";
import { expectTypeOf } from "expect-type";
import type { Questionnaire, ValueSet } from "fhir/r4.js";
import type { z } from "zod";
import { canonicalSchema, questionnaireSchema } from "../src/index.js";

// A primitive extension needs content beyond its id (ele-1).
const absent = {
  extension: [
    {
      url: "http://hl7.org/fhir/StructureDefinition/data-absent-reason",
      valueCode: "unknown",
    },
  ],
};

describe("Questionnaire Resource", () => {
  it("should validate FHIR questionnaires from questionnaires.json", () => {
    type Schema = z.output<typeof questionnaireSchema>;
    expectTypeOf<Questionnaire>().toExtend<Schema>();

    const data = readFileSync("test/resources/questionnaires.json", "utf-8");
    const decodedJson = JSON.parse(data) as Record<string, unknown>;

    Object.values(decodedJson).forEach((jsonValue) => {
      const fhirResource = questionnaireSchema.parse(jsonValue);
      expect(fhirResource).toEqual(jsonValue);
    });
  });

  it("should keep answerValueSet, derivedFrom, and primitive extensions", () => {
    const valueSet: ValueSet = {
      resourceType: "ValueSet",
      id: "yes-no",
      status: "active",
      compose: {
        include: [{ system: "http://example.org/CodeSystem/yes-no" }],
      },
    };
    const questionnaire: Questionnaire = {
      resourceType: "Questionnaire",
      status: "active",
      derivedFrom: ["http://example.org/Questionnaire/base|1.0.0"],
      _derivedFrom: [absent],
      approvalDate: "2026-01-15",
      lastReviewDate: "2026-06-01",
      contained: [valueSet],
      item: [
        {
          linkId: "contained",
          type: "choice",
          _type: absent,
          answerValueSet: "#yes-no",
          _answerValueSet: absent,
        },
        {
          linkId: "external",
          type: "choice",
          answerValueSet: "http://example.org/ValueSet/colors|2.0",
          enableWhen: [
            { question: "contained", operator: "exists", answerBoolean: true },
            {
              question: "contained",
              operator: "=",
              _answerDecimal: absent,
            },
          ],
          enableBehavior: "any",
          _enableBehavior: absent,
        },
        {
          linkId: "options",
          type: "choice",
          answerOption: [
            { valueInteger: 1, _valueInteger: absent },
            { valueString: "two" },
          ],
          initial: [{ valueInteger: 1, _valueInteger: absent }],
        },
      ],
    };

    const parsed = questionnaireSchema.parse(questionnaire);
    expect(parsed).toEqual(questionnaire);
  });

  it.each([
    ["answerOption.valueDecimal", { answerOption: [{ valueDecimal: 1.5 }] }],
    [
      "answerOption.valueDateTime",
      { answerOption: [{ valueDateTime: "2026-01-01T00:00:00Z" }] },
    ],
    [
      "answerOption.valueUri",
      { answerOption: [{ valueUri: "http://example.org" }] },
    ],
    [
      "answerOption.valueQuantity",
      { answerOption: [{ valueQuantity: { value: 1 } }] },
    ],
    [
      "answerOption.valueAttachment",
      { answerOption: [{ valueAttachment: { url: "http://example.org" } }] },
    ],
    ["answerOption without a value", { answerOption: [{}] }],
    [
      "answerOption with two values",
      { answerOption: [{ valueInteger: 1, valueString: "1" }] },
    ],
    [
      "enableWhen.answerUri",
      {
        enableWhen: [
          { question: "q", operator: "=", answerUri: "http://example.org" },
        ],
      },
    ],
    [
      "enableWhen.answerAttachment",
      {
        enableWhen: [
          {
            question: "q",
            operator: "=",
            answerAttachment: { url: "http://example.org" },
          },
        ],
      },
    ],
    [
      "enableWhen without an answer",
      { enableWhen: [{ question: "q", operator: "exists" }] },
    ],
    ["initial without a value", { initial: [{}] }],
    [
      "answerOption.valueDecimal next to valueInteger",
      { answerOption: [{ valueInteger: 1, valueDecimal: 1.5 }] },
    ],
    [
      "answerOption._valueDateTime",
      { answerOption: [{ _valueDateTime: absent }] },
    ],
    [
      "answerOption.valueString with _valueInteger",
      { answerOption: [{ valueString: "1", _valueInteger: absent }] },
    ],
    [
      "enableWhen.answerUri next to answerBoolean",
      {
        enableWhen: [
          {
            question: "q",
            operator: "=",
            answerBoolean: true,
            answerUri: "http://example.org",
          },
        ],
      },
    ],
    [
      "enableWhen with two answers",
      {
        enableWhen: [
          {
            question: "q",
            operator: "=",
            answerBoolean: true,
            answerInteger: 1,
          },
        ],
      },
    ],
    [
      "initial.valueCodeableConcept next to valueInteger",
      { initial: [{ valueInteger: 1, valueCodeableConcept: { text: "x" } }] },
    ],
    [
      "initial with two values",
      { initial: [{ valueInteger: 1, valueString: "1" }] },
    ],
    ["an empty answerValueSet", { answerValueSet: "" }],
    [
      "initial.valueCodeableConcept",
      { initial: [{ valueCodeableConcept: { text: "x" } }] },
    ],
    ["an empty definition", { definition: "" }],
    ["a definition with whitespace", { definition: "http://example.org/a b" }],
    ["answerOption._valueCoding", { answerOption: [{ _valueCoding: absent }] }],
    [
      "enableWhen._answerQuantity",
      {
        enableWhen: [{ question: "q", operator: "=", _answerQuantity: absent }],
      },
    ],
    ["initial._valueReference", { initial: [{ _valueReference: absent }] }],
  ])("should refuse %s", (_, fields) => {
    const questionnaire = {
      resourceType: "Questionnaire",
      status: "active",
      item: [{ linkId: "q", type: "choice", ...fields }],
    };
    expect(questionnaireSchema.safeParse(questionnaire).success).toBe(false);
  });

  it("should refuse an empty derivedFrom canonical", () => {
    const questionnaire = {
      resourceType: "Questionnaire",
      status: "active",
      derivedFrom: [""],
    };
    expect(questionnaireSchema.safeParse(questionnaire).success).toBe(false);
  });

  it.each([
    ["#contained", true],
    ["http://example.org/ValueSet/x|1.0", true],
    ["urn:uuid:7b9c9f8e-0d3c-4c1a-9e4f-2d6a1b3c5e7f", true],
    ["", false],
    ["has spaces", false],
  ])("should check the canonical %j", (canonical, valid) => {
    expect(canonicalSchema.safeParse(canonical).success).toBe(valid);
  });

  it("should report the path of a type outside R4 in a nested item", () => {
    const result = questionnaireSchema.safeParse({
      resourceType: "Questionnaire",
      status: "active",
      item: [
        {
          linkId: "group",
          type: "group",
          item: [
            {
              linkId: "q",
              type: "choice",
              answerOption: [{ valueInteger: 1 }, { valueDecimal: 1.5 }],
            },
          ],
        },
      ],
    });
    // A strict object names the key it does not admit on the object that carries it.
    expect(result.error?.issues[0]).toMatchObject({
      code: "unrecognized_keys",
      keys: ["valueDecimal"],
      path: ["item", 0, "item", 0, "answerOption", 1],
    });
  });

  it("should keep extensions inside choice elements", () => {
    const questionnaire: Questionnaire = {
      resourceType: "Questionnaire",
      status: "active",
      item: [
        {
          linkId: "q",
          type: "choice",
          answerOption: [
            {
              valueCoding: { code: "a" },
              extension: [
                {
                  url: "http://hl7.org/fhir/StructureDefinition/itemWeight",
                  valueDecimal: 1.5,
                },
              ],
            },
            {
              valueString: "b",
              _valueString: {
                extension: [
                  {
                    url: "http://example.org/StructureDefinition/weight",
                    valueQuantity: { value: 2 },
                  },
                ],
              },
            },
          ],
        },
      ],
    };
    const parsed = questionnaireSchema.parse(questionnaire);
    expect(parsed).toEqual(questionnaire);
  });

  it.each([
    ["approvalDate", "2026-01-15T10:00:00Z"],
    ["approvalDate", "x2026"],
    ["lastReviewDate", "2026-13-01"],
  ])("should refuse %s %j", (field, value) => {
    const questionnaire = {
      resourceType: "Questionnaire",
      status: "active",
      [field]: value,
    };
    expect(questionnaireSchema.safeParse(questionnaire).success).toBe(false);
  });
});
