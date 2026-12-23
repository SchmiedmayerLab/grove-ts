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

/** A Task, as the functions of this module take it. */
export type Task = ReadonlyFhirJson<R4.Task>;

/** The value of `Task.input.value[x]`, one of its alternatives. */
export type InputValue =
  | {
      readonly type: "base64Binary";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "code";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "decimal";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "id";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "instant";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "markdown";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "oid";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "positiveInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "time";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "unsignedInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "uri";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "url";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "uuid";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Address"; readonly value: ReadonlyFhirJson<R4.Address> }
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | {
      readonly type: "Annotation";
      readonly value: ReadonlyFhirJson<R4.Annotation>;
    }
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | { readonly type: "Coding"; readonly value: ReadonlyFhirJson<R4.Coding> }
  | {
      readonly type: "ContactPoint";
      readonly value: ReadonlyFhirJson<R4.ContactPoint>;
    }
  | { readonly type: "Count"; readonly value: ReadonlyFhirJson<R4.Count> }
  | { readonly type: "Distance"; readonly value: ReadonlyFhirJson<R4.Distance> }
  | { readonly type: "Duration"; readonly value: ReadonlyFhirJson<R4.Duration> }
  | {
      readonly type: "HumanName";
      readonly value: ReadonlyFhirJson<R4.HumanName>;
    }
  | {
      readonly type: "Identifier";
      readonly value: ReadonlyFhirJson<R4.Identifier>;
    }
  | { readonly type: "Money"; readonly value: ReadonlyFhirJson<R4.Money> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "SampledData";
      readonly value: ReadonlyFhirJson<R4.SampledData>;
    }
  | {
      readonly type: "Signature";
      readonly value: ReadonlyFhirJson<R4.Signature>;
    }
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> }
  | {
      readonly type: "ContactDetail";
      readonly value: ReadonlyFhirJson<R4.ContactDetail>;
    }
  | {
      readonly type: "Contributor";
      readonly value: ReadonlyFhirJson<R4.Contributor>;
    }
  | {
      readonly type: "DataRequirement";
      readonly value: ReadonlyFhirJson<R4.DataRequirement>;
    }
  | {
      readonly type: "Expression";
      readonly value: ReadonlyFhirJson<R4.Expression>;
    }
  | {
      readonly type: "ParameterDefinition";
      readonly value: ReadonlyFhirJson<R4.ParameterDefinition>;
    }
  | {
      readonly type: "RelatedArtifact";
      readonly value: ReadonlyFhirJson<R4.RelatedArtifact>;
    }
  | {
      readonly type: "TriggerDefinition";
      readonly value: ReadonlyFhirJson<R4.TriggerDefinition>;
    }
  | {
      readonly type: "UsageContext";
      readonly value: ReadonlyFhirJson<R4.UsageContext>;
    }
  | { readonly type: "Dosage"; readonly value: ReadonlyFhirJson<R4.Dosage> }
  | { readonly type: "Meta"; readonly value: ReadonlyFhirJson<R4.Meta> };

const inputValueAlternatives: readonly ChoiceAlternative[] = [
  ["base64Binary", "valueBase64Binary", true],
  ["boolean", "valueBoolean", true],
  ["canonical", "valueCanonical", true],
  ["code", "valueCode", true],
  ["date", "valueDate", true],
  ["dateTime", "valueDateTime", true],
  ["decimal", "valueDecimal", true],
  ["id", "valueId", true],
  ["instant", "valueInstant", true],
  ["integer", "valueInteger", true],
  ["markdown", "valueMarkdown", true],
  ["oid", "valueOid", true],
  ["positiveInt", "valuePositiveInt", true],
  ["string", "valueString", true],
  ["time", "valueTime", true],
  ["unsignedInt", "valueUnsignedInt", true],
  ["uri", "valueUri", true],
  ["url", "valueUrl", true],
  ["uuid", "valueUuid", true],
  ["Address", "valueAddress", false],
  ["Age", "valueAge", false],
  ["Annotation", "valueAnnotation", false],
  ["Attachment", "valueAttachment", false],
  ["CodeableConcept", "valueCodeableConcept", false],
  ["Coding", "valueCoding", false],
  ["ContactPoint", "valueContactPoint", false],
  ["Count", "valueCount", false],
  ["Distance", "valueDistance", false],
  ["Duration", "valueDuration", false],
  ["HumanName", "valueHumanName", false],
  ["Identifier", "valueIdentifier", false],
  ["Money", "valueMoney", false],
  ["Period", "valuePeriod", false],
  ["Quantity", "valueQuantity", false],
  ["Range", "valueRange", false],
  ["Ratio", "valueRatio", false],
  ["Reference", "valueReference", false],
  ["SampledData", "valueSampledData", false],
  ["Signature", "valueSignature", false],
  ["Timing", "valueTiming", false],
  ["ContactDetail", "valueContactDetail", false],
  ["Contributor", "valueContributor", false],
  ["DataRequirement", "valueDataRequirement", false],
  ["Expression", "valueExpression", false],
  ["ParameterDefinition", "valueParameterDefinition", false],
  ["RelatedArtifact", "valueRelatedArtifact", false],
  ["TriggerDefinition", "valueTriggerDefinition", false],
  ["UsageContext", "valueUsageContext", false],
  ["Dosage", "valueDosage", false],
  ["Meta", "valueMeta", false],
];

/** Content to use in performing the task */
export const inputValue = (
  taskInput: ReadonlyFhirJson<R4.TaskInput>,
): InputValue | undefined =>
  choiceValue(taskInput, inputValueAlternatives) as InputValue | undefined;

/** The value of `Task.output.value[x]`, one of its alternatives. */
export type OutputValue =
  | {
      readonly type: "base64Binary";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "canonical";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "code";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "date";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "decimal";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "id";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "instant";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "markdown";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "oid";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "positiveInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "time";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "unsignedInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "uri";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "url";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "uuid";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Address"; readonly value: ReadonlyFhirJson<R4.Address> }
  | { readonly type: "Age"; readonly value: ReadonlyFhirJson<R4.Age> }
  | {
      readonly type: "Annotation";
      readonly value: ReadonlyFhirJson<R4.Annotation>;
    }
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    }
  | { readonly type: "Coding"; readonly value: ReadonlyFhirJson<R4.Coding> }
  | {
      readonly type: "ContactPoint";
      readonly value: ReadonlyFhirJson<R4.ContactPoint>;
    }
  | { readonly type: "Count"; readonly value: ReadonlyFhirJson<R4.Count> }
  | { readonly type: "Distance"; readonly value: ReadonlyFhirJson<R4.Distance> }
  | { readonly type: "Duration"; readonly value: ReadonlyFhirJson<R4.Duration> }
  | {
      readonly type: "HumanName";
      readonly value: ReadonlyFhirJson<R4.HumanName>;
    }
  | {
      readonly type: "Identifier";
      readonly value: ReadonlyFhirJson<R4.Identifier>;
    }
  | { readonly type: "Money"; readonly value: ReadonlyFhirJson<R4.Money> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | { readonly type: "Quantity"; readonly value: ReadonlyFhirJson<R4.Quantity> }
  | { readonly type: "Range"; readonly value: ReadonlyFhirJson<R4.Range> }
  | { readonly type: "Ratio"; readonly value: ReadonlyFhirJson<R4.Ratio> }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "SampledData";
      readonly value: ReadonlyFhirJson<R4.SampledData>;
    }
  | {
      readonly type: "Signature";
      readonly value: ReadonlyFhirJson<R4.Signature>;
    }
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> }
  | {
      readonly type: "ContactDetail";
      readonly value: ReadonlyFhirJson<R4.ContactDetail>;
    }
  | {
      readonly type: "Contributor";
      readonly value: ReadonlyFhirJson<R4.Contributor>;
    }
  | {
      readonly type: "DataRequirement";
      readonly value: ReadonlyFhirJson<R4.DataRequirement>;
    }
  | {
      readonly type: "Expression";
      readonly value: ReadonlyFhirJson<R4.Expression>;
    }
  | {
      readonly type: "ParameterDefinition";
      readonly value: ReadonlyFhirJson<R4.ParameterDefinition>;
    }
  | {
      readonly type: "RelatedArtifact";
      readonly value: ReadonlyFhirJson<R4.RelatedArtifact>;
    }
  | {
      readonly type: "TriggerDefinition";
      readonly value: ReadonlyFhirJson<R4.TriggerDefinition>;
    }
  | {
      readonly type: "UsageContext";
      readonly value: ReadonlyFhirJson<R4.UsageContext>;
    }
  | { readonly type: "Dosage"; readonly value: ReadonlyFhirJson<R4.Dosage> }
  | { readonly type: "Meta"; readonly value: ReadonlyFhirJson<R4.Meta> };

const outputValueAlternatives: readonly ChoiceAlternative[] = [
  ["base64Binary", "valueBase64Binary", true],
  ["boolean", "valueBoolean", true],
  ["canonical", "valueCanonical", true],
  ["code", "valueCode", true],
  ["date", "valueDate", true],
  ["dateTime", "valueDateTime", true],
  ["decimal", "valueDecimal", true],
  ["id", "valueId", true],
  ["instant", "valueInstant", true],
  ["integer", "valueInteger", true],
  ["markdown", "valueMarkdown", true],
  ["oid", "valueOid", true],
  ["positiveInt", "valuePositiveInt", true],
  ["string", "valueString", true],
  ["time", "valueTime", true],
  ["unsignedInt", "valueUnsignedInt", true],
  ["uri", "valueUri", true],
  ["url", "valueUrl", true],
  ["uuid", "valueUuid", true],
  ["Address", "valueAddress", false],
  ["Age", "valueAge", false],
  ["Annotation", "valueAnnotation", false],
  ["Attachment", "valueAttachment", false],
  ["CodeableConcept", "valueCodeableConcept", false],
  ["Coding", "valueCoding", false],
  ["ContactPoint", "valueContactPoint", false],
  ["Count", "valueCount", false],
  ["Distance", "valueDistance", false],
  ["Duration", "valueDuration", false],
  ["HumanName", "valueHumanName", false],
  ["Identifier", "valueIdentifier", false],
  ["Money", "valueMoney", false],
  ["Period", "valuePeriod", false],
  ["Quantity", "valueQuantity", false],
  ["Range", "valueRange", false],
  ["Ratio", "valueRatio", false],
  ["Reference", "valueReference", false],
  ["SampledData", "valueSampledData", false],
  ["Signature", "valueSignature", false],
  ["Timing", "valueTiming", false],
  ["ContactDetail", "valueContactDetail", false],
  ["Contributor", "valueContributor", false],
  ["DataRequirement", "valueDataRequirement", false],
  ["Expression", "valueExpression", false],
  ["ParameterDefinition", "valueParameterDefinition", false],
  ["RelatedArtifact", "valueRelatedArtifact", false],
  ["TriggerDefinition", "valueTriggerDefinition", false],
  ["UsageContext", "valueUsageContext", false],
  ["Dosage", "valueDosage", false],
  ["Meta", "valueMeta", false],
];

/** Result of output */
export const outputValue = (
  taskOutput: ReadonlyFhirJson<R4.TaskOutput>,
): OutputValue | undefined =>
  choiceValue(taskOutput, outputValueAlternatives) as OutputValue | undefined;
