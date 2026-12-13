//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { z } from "zod";
import { codeSchema, uriSchema } from "./elements/dataTypes/primitiveTypes.js";
import data from "./questionnaire-authoring-data.json" with { type: "json" };

const codingFields = {
  system: uriSchema,
  code: codeSchema,
  display: z.string().optional(),
};
const coding = z.object(codingFields).readonly();
const quantity = z
  .object({
    system: uriSchema,
    code: codeSchema,
    unit: z.string(),
    authoringDisplay: z.string().optional(),
  })
  .readonly();
const resultFields = {
  valueSet: uriSchema.optional(),
  resultCodes: z.array(coding).readonly().optional(),
};
const component = z
  .object({
    id: z.string(),
    code: coding,
    cardinality: z.string(),
    quantity: quantity.optional(),
    ...resultFields,
  })
  .readonly();
const measurement = z
  .object({
    id: z.string(),
    title: z.string(),
    profile: uriSchema,
    code: coding,
    category: coding.optional(),
    requiredCodings: z.array(coding).readonly().optional(),
    valueKind: z.enum(["quantity", "components", "codeableConcept"]),
    quantity: quantity.optional(),
    components: z.array(component).readonly(),
    ...resultFields,
  })
  .readonly();
const coverage = z
  .object({
    id: z.string(),
    status: z.enum([
      "supported",
      "mapped-standard",
      "platform-exclusive",
      "unmodeled",
      "deferred",
      "intentionally-unsupported",
    ]),
  })
  .readonly();
const extension = z
  .object({
    path: z.string(),
    name: z.string(),
    url: uriSchema,
    version: z.string().optional(),
    min: z.number().int().nonnegative(),
    max: z.string(),
    fixedValueCoding: coding.optional(),
  })
  .readonly();
const sha256 = z.string().regex(/^[0-9a-f]{64}$/);
const fhirPackage = z
  .object({ id: z.string(), version: z.string(), sha256 })
  .readonly();
const authoringData = z
  .object({
    revision: z.string().regex(/^[0-9a-f]{40}$/),
    fhirVersion: z.string(),
    catalog: z.object({ path: z.string(), sha256 }).readonly(),
    packages: z
      .object({ questionnaire: fhirPackage, mobile: fhirPackage })
      .readonly(),
    profiles: z
      .object({ questionnaire: uriSchema, questionnaireResponse: uriSchema })
      .readonly(),
    questionnaireSubjectType: codeSchema,
    extensions: z.array(extension).readonly(),
    coverage: z.array(coverage).readonly(),
    measurements: z.array(measurement).readonly(),
  })
  .readonly();

export type QuestionnaireAuthoringData = z.infer<typeof authoringData>;
export type QuestionnaireMeasurement = z.infer<typeof measurement>;
export type QuestionnaireMeasurementComponent = z.infer<typeof component>;

/** Authoring facts from a single Grove FHIR guide revision. */
export const questionnaireAuthoringData: QuestionnaireAuthoringData =
  authoringData.parse(data);
