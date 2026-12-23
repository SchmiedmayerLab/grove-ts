//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  UNCHECKED_BINDINGS,
  bundleSchema,
  patientSchema,
  periodSchema,
  questionnaireItemTypeCodes,
  questionnaireSchema,
  resourceSchema,
} from "../src/index.js";

describe("resource dispatch", () => {
  it.each(["toString", "constructor", "__proto__", "hasOwnProperty"])(
    "rejects the resourceType %j without throwing",
    (resourceType) => {
      const resource: unknown = JSON.parse(
        `{"resourceType": ${JSON.stringify(resourceType)}}`,
      );
      expect(resourceSchema.safeParse(resource).success).toBe(false);
      expect(
        patientSchema.safeParse({
          resourceType: "Patient",
          contained: [resource],
        }).success,
      ).toBe(false);
      expect(
        bundleSchema.safeParse({
          resourceType: "Bundle",
          type: "collection",
          entry: [{ resource }],
        }).success,
      ).toBe(false);
    },
  );
});

describe("Resource.id", () => {
  it.each([
    ["example-1.a", true],
    ["a".repeat(64), true],
    ["a b/c", false],
    ["a".repeat(65), false],
  ])("checks the id %j", (id, valid) => {
    expect(
      patientSchema.safeParse({ resourceType: "Patient", id }).success,
    ).toBe(valid);
  });
});

describe("abstract codes", () => {
  it("leaves the abstract item type question out of the codes and the schema", () => {
    expect(questionnaireItemTypeCodes).not.toContain("question");
    const questionnaire = (type: string) => ({
      resourceType: "Questionnaire",
      status: "active",
      item: [{ linkId: "q", type }],
    });
    expect(
      questionnaireSchema.safeParse(questionnaire("question")).success,
    ).toBe(false);
    expect(questionnaireSchema.safeParse(questionnaire("string")).success).toBe(
      true,
    );
  });
});

describe("per-1", () => {
  it.each([
    ["2024-05-17T10:00:00Z", "2024-05-17", true],
    ["2024-05-17", "2024-05-17T10:00:00Z", true],
    ["2024-05-17T23:00:00-10:00", "2024-05-17", true],
    ["2024-05", "2024", true],
    ["2024-05-17T10:00:00Z", "2024-05-17T09:59:59Z", false],
    ["2024-05-17T10:00:00+02:00", "2024-05-17T08:30:00Z", true],
    ["2024-05-17T10:00:00Z", "2024-05-15", false],
    ["2016-12-31T23:59:60Z", "2017-01-01T00:00:00Z", true],
    ["2017-01-01T00:00:00Z", "2016-12-31T23:59:60Z", false],
    ["2024-05-18", "2024-05-17", false],
    ["2024-05-19", "2024-05-17", false],
    ["2024-06", "2024-05", false],
    ["2025", "2024", false],
    ["2024-05-17", "2024-05-17", true],
    ["2024-05", "2024-05-31", true],
  ])("orders the start %j against the end %j", (start, end, valid) => {
    expect(periodSchema.safeParse({ start, end }).success).toBe(valid);
  });
});

describe("unchecked bindings", () => {
  it("publishes the required bindings the schemas cannot enumerate", () => {
    expect(UNCHECKED_BINDINGS["Attachment.contentType"]).toBe(
      "http://hl7.org/fhir/ValueSet/mimetypes",
    );
    expect(Object.keys(UNCHECKED_BINDINGS).length).toBeGreaterThan(10);
  });
});
