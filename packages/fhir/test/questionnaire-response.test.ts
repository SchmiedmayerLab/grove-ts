//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { readFileSync } from "node:fs";
import { expectTypeOf } from "expect-type";
import type { QuestionnaireResponse } from "fhir/r4.js";
import type { z } from "zod";
import { questionnaireResponseSchema } from "../src/index.js";

// A primitive extension needs content beyond its id (ele-1).
const absent = {
  extension: [
    {
      url: "http://hl7.org/fhir/StructureDefinition/data-absent-reason",
      valueCode: "unknown",
    },
  ],
};

describe("QuestionnaireResponse Resource", () => {
  it("should validate FHIR questionnaireResponse from questionnaireResponses.json", () => {
    type Schema = z.output<typeof questionnaireResponseSchema>;
    expectTypeOf<QuestionnaireResponse>().toExtend<Schema>();

    const data = readFileSync(
      "test/resources/questionnaireResponses.json",
      "utf-8",
    );
    const decodedJson = JSON.parse(data) as Record<string, unknown>;

    Object.values(decodedJson).forEach((jsonValue) => {
      const parsedResource = questionnaireResponseSchema.parse(jsonValue);
      expect(parsedResource).toEqual(jsonValue);
    });
  });

  it("should refuse an answer with two values", () => {
    const response = {
      resourceType: "QuestionnaireResponse",
      status: "completed",
      item: [{ linkId: "q", answer: [{ valueInteger: 1, valueString: "1" }] }],
    };
    expect(questionnaireResponseSchema.safeParse(response).success).toBe(false);
  });

  it.each([
    ["valueCodeableConcept", { valueCodeableConcept: { text: "x" } }],
    [
      "valueCodeableConcept next to valueString",
      { valueString: "x", valueCodeableConcept: { text: "x" } },
    ],
    ["_valueCanonical", { _valueCanonical: absent }],
    ["_valueCoding", { _valueCoding: absent }],
  ])("should refuse an answer with %s", (_, answer) => {
    const response = {
      resourceType: "QuestionnaireResponse",
      status: "completed",
      item: [{ linkId: "q", answer: [answer] }],
    };
    expect(questionnaireResponseSchema.safeParse(response).success).toBe(false);
  });

  it("should keep an answer without a value", () => {
    const response: QuestionnaireResponse = {
      resourceType: "QuestionnaireResponse",
      status: "completed",
      item: [{ linkId: "q", answer: [{ item: [{ linkId: "nested" }] }] }],
    };
    const parsed = questionnaireResponseSchema.parse(response);
    expect(parsed).toEqual(response);
  });

  it("should keep an answer that only has primitive extensions", () => {
    const response: QuestionnaireResponse = {
      resourceType: "QuestionnaireResponse",
      status: "completed",
      item: [{ linkId: "q", answer: [{ _valueString: absent }] }],
    };
    const parsed = questionnaireResponseSchema.parse(response);
    expect(parsed).toEqual(response);
  });

  it("should report the path of a type outside R4 in a nested answer", () => {
    const result = questionnaireResponseSchema.safeParse({
      resourceType: "QuestionnaireResponse",
      status: "completed",
      item: [
        {
          linkId: "parent",
          answer: [
            {
              valueBoolean: true,
              item: [
                {
                  linkId: "child",
                  answer: [{ valueCodeableConcept: { text: "x" } }],
                },
              ],
            },
          ],
        },
      ],
    });
    // A strict object names the key it does not admit on the object that carries it.
    expect(result.error?.issues[0]).toMatchObject({
      code: "unrecognized_keys",
      keys: ["valueCodeableConcept"],
      path: ["item", 0, "answer", 0, "item", 0, "answer", 0],
    });
  });

  it.each([
    ["http://example.org/Questionnaire/q|1.0.0", true],
    ["#contained", true],
    ["", false],
    ["http://example.org/Questionnaire/a b", false],
  ])("should check the questionnaire canonical %j", (questionnaire, valid) => {
    const response = {
      resourceType: "QuestionnaireResponse",
      status: "completed",
      questionnaire,
    };
    expect(questionnaireResponseSchema.safeParse(response).success).toBe(valid);
  });
});
