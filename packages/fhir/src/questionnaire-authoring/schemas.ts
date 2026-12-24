//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { z } from "zod";

/** A code with its system, as the guide states it. */
export const authoringCodingSchema = z
  .strictObject({
    system: z.url(),
    code: z.string().min(1),
    display: z.string().min(1).optional(),
  })
  .readonly();

/** The unit a measurement is recorded in. */
export const authoringQuantitySchema = z
  .strictObject({
    system: z.url(),
    code: z.string().min(1),
    /** The unit label of the Observation's Quantity. */
    unit: z.string().min(1),
    /**
     * The display of the `unitOption` Coding, where the guide's Home Vitals example states one.
     * Without it, write no display: `unit` is no display the code system publishes.
     */
    authoringDisplay: z.string().min(1).optional(),
  })
  .readonly();

/** The coded results a measurement or component admits. */
const codedResult = {
  valueSet: z.url(),
  resultCodes: z.array(authoringCodingSchema).min(1).readonly(),
};

const componentFacts = {
  id: z.string().min(1),
  code: authoringCodingSchema,
  /** The cardinality of the component slice, such as `1..1`. */
  cardinality: z.string().regex(/^\d+\.\.(?:\d+|\*)$/u),
};

/** One component of a measurement, with either a unit or coded results. */
export const questionnaireMeasurementComponentSchema = z.union([
  z
    .strictObject({ ...componentFacts, quantity: authoringQuantitySchema })
    .readonly(),
  z.strictObject({ ...componentFacts, ...codedResult }).readonly(),
]);

const measurementFacts = {
  id: z.string().min(1),
  title: z.string().min(1),
  /** The canonical URL of the Mobile Observation profile. */
  profile: z.url(),
  code: authoringCodingSchema,
  category: authoringCodingSchema.optional(),
  requiredCodings: z.array(authoringCodingSchema).readonly().optional(),
};
const components = z.array(questionnaireMeasurementComponentSchema);

/** A measurement a Questionnaire can collect; `valueKind` tells how its value is given. */
export const questionnaireMeasurementSchema = z.discriminatedUnion(
  "valueKind",
  [
    z
      .strictObject({
        ...measurementFacts,
        valueKind: z.literal("quantity"),
        quantity: authoringQuantitySchema,
        components: components.readonly(),
      })
      .readonly(),
    z
      .strictObject({
        ...measurementFacts,
        valueKind: z.literal("codeableConcept"),
        ...codedResult,
        components: components.readonly(),
      })
      .readonly(),
    z
      .strictObject({
        ...measurementFacts,
        valueKind: z.literal("components"),
        components: components.min(1).readonly(),
      })
      .readonly(),
  ],
);

/** How the guide covers a measurement in Questionnaires. */
export const questionnaireCoverageStatusSchema = z.enum([
  "supported",
  "mapped-standard",
  "platform-exclusive",
  "unmodeled",
  "deferred",
  "intentionally-unsupported",
]);

/** An extension the Questionnaire profile names on one element. */
export const questionnaireExtensionSliceSchema = z
  .strictObject({
    /** The element that carries the extension, such as `Questionnaire.item.extension`. */
    path: z.string().endsWith(".extension"),
    name: z.string().min(1),
    url: z.url(),
    version: z.string().min(1).optional(),
    min: z.int().nonnegative(),
    max: z.string().regex(/^(?:\d+|\*)$/u),
    fixedValueCoding: authoringCodingSchema.optional(),
  })
  .readonly();

const sha256 = z.string().regex(/^[\da-f]{64}$/u);
const guidePackage = z
  .strictObject({ id: z.string().min(1), version: z.string().min(1), sha256 })
  .readonly();

/** The facts of one Grove FHIR release that Questionnaire authoring needs. */
export const questionnaireAuthoringDataSchema = z
  .strictObject({
    /** The source commit of the release. */
    revision: z.string().regex(/^[\da-f]{40}$/u),
    fhirVersion: z.string().min(1),
    catalog: z.strictObject({ path: z.string().min(1), sha256 }).readonly(),
    packages: z
      .strictObject({ questionnaire: guidePackage, mobile: guidePackage })
      .readonly(),
    profiles: z
      .strictObject({ questionnaire: z.url(), questionnaireResponse: z.url() })
      .readonly(),
    /** The only entry of a Grove Questionnaire's `subjectType`. */
    questionnaireSubjectType: z.string().min(1),
    extensions: z.array(questionnaireExtensionSliceSchema).readonly(),
    coverage: z
      .array(
        z
          .strictObject({
            id: z.string().min(1),
            status: questionnaireCoverageStatusSchema,
          })
          .readonly(),
      )
      .readonly(),
    measurements: z.array(questionnaireMeasurementSchema).readonly(),
  })
  .readonly();

export type AuthoringCoding = z.infer<typeof authoringCodingSchema>;
export type AuthoringQuantity = z.infer<typeof authoringQuantitySchema>;
export type QuestionnaireMeasurementComponent = z.infer<
  typeof questionnaireMeasurementComponentSchema
>;
export type QuestionnaireMeasurement = z.infer<
  typeof questionnaireMeasurementSchema
>;
export type QuestionnaireCoverageStatus = z.infer<
  typeof questionnaireCoverageStatusSchema
>;
export type QuestionnaireExtensionSlice = z.infer<
  typeof questionnaireExtensionSliceSchema
>;
export type QuestionnaireAuthoringData = z.infer<
  typeof questionnaireAuthoringDataSchema
>;
