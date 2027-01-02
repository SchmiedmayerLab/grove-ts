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

/** A StructureMap, as the functions of this module take it. */
export type StructureMap = ReadonlyFhirJson<R4.StructureMap>;

/** The value of `StructureMap.group.rule.source.defaultValue[x]`, one of its alternatives. */
export type GroupRuleSourceDefaultValue =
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

const groupRuleSourceDefaultValueAlternatives: readonly ChoiceAlternative[] = [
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

/** Default value if no value exists */
export const groupRuleSourceDefaultValue = (
  structureMapGroupRuleSource: ReadonlyFhirJson<R4.StructureMapGroupRuleSource>,
): GroupRuleSourceDefaultValue | undefined =>
  choiceValue(
    structureMapGroupRuleSource,
    groupRuleSourceDefaultValueAlternatives,
  ) as GroupRuleSourceDefaultValue | undefined;

/** The value of `StructureMap.group.rule.target.parameter.value[x]`, one of its alternatives. */
export type GroupRuleTargetParameterValue =
  | {
      readonly type: "id";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "decimal";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const groupRuleTargetParameterValueAlternatives: readonly ChoiceAlternative[] =
  [
    ["id", "valueId", true],
    ["string", "valueString", true],
    ["boolean", "valueBoolean", true],
    ["integer", "valueInteger", true],
    ["decimal", "valueDecimal", true],
  ];

/** Parameter value - variable or literal */
export const groupRuleTargetParameterValue = (
  structureMapGroupRuleTargetParameter: ReadonlyFhirJson<R4.StructureMapGroupRuleTargetParameter>,
): GroupRuleTargetParameterValue | undefined =>
  choiceValue(
    structureMapGroupRuleTargetParameter,
    groupRuleTargetParameterValueAlternatives,
  ) as GroupRuleTargetParameterValue | undefined;
