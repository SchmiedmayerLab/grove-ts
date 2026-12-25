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

/** An ElementDefinition, as the functions of this module take it. */
export type ElementDefinition = ReadonlyFhirJson<R4.ElementDefinition>;

/** The value of `ElementDefinition.defaultValue[x]`, one of its alternatives. */
export type DefaultValue =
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

const defaultValueAlternatives: readonly ChoiceAlternative[] = [
  ["base64Binary", "defaultValueBase64Binary", true],
  ["boolean", "defaultValueBoolean", true],
  ["canonical", "defaultValueCanonical", true],
  ["code", "defaultValueCode", true],
  ["date", "defaultValueDate", true],
  ["dateTime", "defaultValueDateTime", true],
  ["decimal", "defaultValueDecimal", true],
  ["id", "defaultValueId", true],
  ["instant", "defaultValueInstant", true],
  ["integer", "defaultValueInteger", true],
  ["markdown", "defaultValueMarkdown", true],
  ["oid", "defaultValueOid", true],
  ["positiveInt", "defaultValuePositiveInt", true],
  ["string", "defaultValueString", true],
  ["time", "defaultValueTime", true],
  ["unsignedInt", "defaultValueUnsignedInt", true],
  ["uri", "defaultValueUri", true],
  ["url", "defaultValueUrl", true],
  ["uuid", "defaultValueUuid", true],
  ["Address", "defaultValueAddress", false],
  ["Age", "defaultValueAge", false],
  ["Annotation", "defaultValueAnnotation", false],
  ["Attachment", "defaultValueAttachment", false],
  ["CodeableConcept", "defaultValueCodeableConcept", false],
  ["Coding", "defaultValueCoding", false],
  ["ContactPoint", "defaultValueContactPoint", false],
  ["Count", "defaultValueCount", false],
  ["Distance", "defaultValueDistance", false],
  ["Duration", "defaultValueDuration", false],
  ["HumanName", "defaultValueHumanName", false],
  ["Identifier", "defaultValueIdentifier", false],
  ["Money", "defaultValueMoney", false],
  ["Period", "defaultValuePeriod", false],
  ["Quantity", "defaultValueQuantity", false],
  ["Range", "defaultValueRange", false],
  ["Ratio", "defaultValueRatio", false],
  ["Reference", "defaultValueReference", false],
  ["SampledData", "defaultValueSampledData", false],
  ["Signature", "defaultValueSignature", false],
  ["Timing", "defaultValueTiming", false],
  ["ContactDetail", "defaultValueContactDetail", false],
  ["Contributor", "defaultValueContributor", false],
  ["DataRequirement", "defaultValueDataRequirement", false],
  ["Expression", "defaultValueExpression", false],
  ["ParameterDefinition", "defaultValueParameterDefinition", false],
  ["RelatedArtifact", "defaultValueRelatedArtifact", false],
  ["TriggerDefinition", "defaultValueTriggerDefinition", false],
  ["UsageContext", "defaultValueUsageContext", false],
  ["Dosage", "defaultValueDosage", false],
  ["Meta", "defaultValueMeta", false],
];

/** Specified value if missing from instance */
export const defaultValue = (
  elementDefinition: ReadonlyFhirJson<R4.ElementDefinition>,
): DefaultValue | undefined =>
  choiceValue(elementDefinition, defaultValueAlternatives) as
    | DefaultValue
    | undefined;

/** The value of `ElementDefinition.fixed[x]`, one of its alternatives. */
export type Fixed =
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

const fixedAlternatives: readonly ChoiceAlternative[] = [
  ["base64Binary", "fixedBase64Binary", true],
  ["boolean", "fixedBoolean", true],
  ["canonical", "fixedCanonical", true],
  ["code", "fixedCode", true],
  ["date", "fixedDate", true],
  ["dateTime", "fixedDateTime", true],
  ["decimal", "fixedDecimal", true],
  ["id", "fixedId", true],
  ["instant", "fixedInstant", true],
  ["integer", "fixedInteger", true],
  ["markdown", "fixedMarkdown", true],
  ["oid", "fixedOid", true],
  ["positiveInt", "fixedPositiveInt", true],
  ["string", "fixedString", true],
  ["time", "fixedTime", true],
  ["unsignedInt", "fixedUnsignedInt", true],
  ["uri", "fixedUri", true],
  ["url", "fixedUrl", true],
  ["uuid", "fixedUuid", true],
  ["Address", "fixedAddress", false],
  ["Age", "fixedAge", false],
  ["Annotation", "fixedAnnotation", false],
  ["Attachment", "fixedAttachment", false],
  ["CodeableConcept", "fixedCodeableConcept", false],
  ["Coding", "fixedCoding", false],
  ["ContactPoint", "fixedContactPoint", false],
  ["Count", "fixedCount", false],
  ["Distance", "fixedDistance", false],
  ["Duration", "fixedDuration", false],
  ["HumanName", "fixedHumanName", false],
  ["Identifier", "fixedIdentifier", false],
  ["Money", "fixedMoney", false],
  ["Period", "fixedPeriod", false],
  ["Quantity", "fixedQuantity", false],
  ["Range", "fixedRange", false],
  ["Ratio", "fixedRatio", false],
  ["Reference", "fixedReference", false],
  ["SampledData", "fixedSampledData", false],
  ["Signature", "fixedSignature", false],
  ["Timing", "fixedTiming", false],
  ["ContactDetail", "fixedContactDetail", false],
  ["Contributor", "fixedContributor", false],
  ["DataRequirement", "fixedDataRequirement", false],
  ["Expression", "fixedExpression", false],
  ["ParameterDefinition", "fixedParameterDefinition", false],
  ["RelatedArtifact", "fixedRelatedArtifact", false],
  ["TriggerDefinition", "fixedTriggerDefinition", false],
  ["UsageContext", "fixedUsageContext", false],
  ["Dosage", "fixedDosage", false],
  ["Meta", "fixedMeta", false],
];

/** Value must be exactly this */
export const fixed = (
  elementDefinition: ReadonlyFhirJson<R4.ElementDefinition>,
): Fixed | undefined =>
  choiceValue(elementDefinition, fixedAlternatives) as Fixed | undefined;

/** The value of `ElementDefinition.pattern[x]`, one of its alternatives. */
export type Pattern =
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

const patternAlternatives: readonly ChoiceAlternative[] = [
  ["base64Binary", "patternBase64Binary", true],
  ["boolean", "patternBoolean", true],
  ["canonical", "patternCanonical", true],
  ["code", "patternCode", true],
  ["date", "patternDate", true],
  ["dateTime", "patternDateTime", true],
  ["decimal", "patternDecimal", true],
  ["id", "patternId", true],
  ["instant", "patternInstant", true],
  ["integer", "patternInteger", true],
  ["markdown", "patternMarkdown", true],
  ["oid", "patternOid", true],
  ["positiveInt", "patternPositiveInt", true],
  ["string", "patternString", true],
  ["time", "patternTime", true],
  ["unsignedInt", "patternUnsignedInt", true],
  ["uri", "patternUri", true],
  ["url", "patternUrl", true],
  ["uuid", "patternUuid", true],
  ["Address", "patternAddress", false],
  ["Age", "patternAge", false],
  ["Annotation", "patternAnnotation", false],
  ["Attachment", "patternAttachment", false],
  ["CodeableConcept", "patternCodeableConcept", false],
  ["Coding", "patternCoding", false],
  ["ContactPoint", "patternContactPoint", false],
  ["Count", "patternCount", false],
  ["Distance", "patternDistance", false],
  ["Duration", "patternDuration", false],
  ["HumanName", "patternHumanName", false],
  ["Identifier", "patternIdentifier", false],
  ["Money", "patternMoney", false],
  ["Period", "patternPeriod", false],
  ["Quantity", "patternQuantity", false],
  ["Range", "patternRange", false],
  ["Ratio", "patternRatio", false],
  ["Reference", "patternReference", false],
  ["SampledData", "patternSampledData", false],
  ["Signature", "patternSignature", false],
  ["Timing", "patternTiming", false],
  ["ContactDetail", "patternContactDetail", false],
  ["Contributor", "patternContributor", false],
  ["DataRequirement", "patternDataRequirement", false],
  ["Expression", "patternExpression", false],
  ["ParameterDefinition", "patternParameterDefinition", false],
  ["RelatedArtifact", "patternRelatedArtifact", false],
  ["TriggerDefinition", "patternTriggerDefinition", false],
  ["UsageContext", "patternUsageContext", false],
  ["Dosage", "patternDosage", false],
  ["Meta", "patternMeta", false],
];

/** Value must have at least these property values */
export const pattern = (
  elementDefinition: ReadonlyFhirJson<R4.ElementDefinition>,
): Pattern | undefined =>
  choiceValue(elementDefinition, patternAlternatives) as Pattern | undefined;

/** The value of `ElementDefinition.example.value[x]`, one of its alternatives. */
export type ExampleValue =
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

const exampleValueAlternatives: readonly ChoiceAlternative[] = [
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

/** Value of Example (one of allowed types) */
export const exampleValue = (
  elementDefinitionExample: ReadonlyFhirJson<R4.ElementDefinitionExample>,
): ExampleValue | undefined =>
  choiceValue(elementDefinitionExample, exampleValueAlternatives) as
    | ExampleValue
    | undefined;

/** The value of `ElementDefinition.minValue[x]`, one of its alternatives. */
export type MinValue =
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
      readonly type: "instant";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "time";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "decimal";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "positiveInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "unsignedInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "Quantity";
      readonly value: ReadonlyFhirJson<R4.Quantity>;
    };

const minValueAlternatives: readonly ChoiceAlternative[] = [
  ["date", "minValueDate", true],
  ["dateTime", "minValueDateTime", true],
  ["instant", "minValueInstant", true],
  ["time", "minValueTime", true],
  ["decimal", "minValueDecimal", true],
  ["integer", "minValueInteger", true],
  ["positiveInt", "minValuePositiveInt", true],
  ["unsignedInt", "minValueUnsignedInt", true],
  ["Quantity", "minValueQuantity", false],
];

/** Minimum Allowed Value (for some types) */
export const minValue = (
  elementDefinition: ReadonlyFhirJson<R4.ElementDefinition>,
): MinValue | undefined =>
  choiceValue(elementDefinition, minValueAlternatives) as MinValue | undefined;

/** The value of `ElementDefinition.maxValue[x]`, one of its alternatives. */
export type MaxValue =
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
      readonly type: "instant";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "time";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "decimal";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "positiveInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "unsignedInt";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "Quantity";
      readonly value: ReadonlyFhirJson<R4.Quantity>;
    };

const maxValueAlternatives: readonly ChoiceAlternative[] = [
  ["date", "maxValueDate", true],
  ["dateTime", "maxValueDateTime", true],
  ["instant", "maxValueInstant", true],
  ["time", "maxValueTime", true],
  ["decimal", "maxValueDecimal", true],
  ["integer", "maxValueInteger", true],
  ["positiveInt", "maxValuePositiveInt", true],
  ["unsignedInt", "maxValueUnsignedInt", true],
  ["Quantity", "maxValueQuantity", false],
];

/** Maximum Allowed Value (for some types) */
export const maxValue = (
  elementDefinition: ReadonlyFhirJson<R4.ElementDefinition>,
): MaxValue | undefined =>
  choiceValue(elementDefinition, maxValueAlternatives) as MaxValue | undefined;
