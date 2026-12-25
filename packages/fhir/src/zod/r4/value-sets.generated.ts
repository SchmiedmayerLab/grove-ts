//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:zod` after changing the generator or the release pin.
//

import { z } from "zod";

// The value sets that required bindings of hl7.fhir.r4.core#4.0.1 name and
// the release enumerates. 211 value sets.

/** AccountStatus: http://hl7.org/fhir/ValueSet/account-status */
export const accountStatusCodes = [
  "active",
  "entered-in-error",
  "inactive",
  "on-hold",
  "unknown",
] as const;
export type AccountStatus = (typeof accountStatusCodes)[number];
export const accountStatusSchema: z.ZodEnum<{
  readonly [K in AccountStatus]: K;
}> = /* @__PURE__ */ z.enum(accountStatusCodes);

/** ActionCardinalityBehavior: http://hl7.org/fhir/ValueSet/action-cardinality-behavior */
export const actionCardinalityBehaviorCodes = ["multiple", "single"] as const;
export type ActionCardinalityBehavior =
  (typeof actionCardinalityBehaviorCodes)[number];
export const actionCardinalityBehaviorSchema: z.ZodEnum<{
  readonly [K in ActionCardinalityBehavior]: K;
}> = /* @__PURE__ */ z.enum(actionCardinalityBehaviorCodes);

/** ActionConditionKind: http://hl7.org/fhir/ValueSet/action-condition-kind */
export const actionConditionKindCodes = [
  "applicability",
  "start",
  "stop",
] as const;
export type ActionConditionKind = (typeof actionConditionKindCodes)[number];
export const actionConditionKindSchema: z.ZodEnum<{
  readonly [K in ActionConditionKind]: K;
}> = /* @__PURE__ */ z.enum(actionConditionKindCodes);

/** ActionGroupingBehavior: http://hl7.org/fhir/ValueSet/action-grouping-behavior */
export const actionGroupingBehaviorCodes = [
  "logical-group",
  "sentence-group",
  "visual-group",
] as const;
export type ActionGroupingBehavior =
  (typeof actionGroupingBehaviorCodes)[number];
export const actionGroupingBehaviorSchema: z.ZodEnum<{
  readonly [K in ActionGroupingBehavior]: K;
}> = /* @__PURE__ */ z.enum(actionGroupingBehaviorCodes);

/** ActionParticipantType: http://hl7.org/fhir/ValueSet/action-participant-type */
export const actionParticipantTypeCodes = [
  "device",
  "patient",
  "practitioner",
  "related-person",
] as const;
export type ActionParticipantType = (typeof actionParticipantTypeCodes)[number];
export const actionParticipantTypeSchema: z.ZodEnum<{
  readonly [K in ActionParticipantType]: K;
}> = /* @__PURE__ */ z.enum(actionParticipantTypeCodes);

/** ActionPrecheckBehavior: http://hl7.org/fhir/ValueSet/action-precheck-behavior */
export const actionPrecheckBehaviorCodes = ["no", "yes"] as const;
export type ActionPrecheckBehavior =
  (typeof actionPrecheckBehaviorCodes)[number];
export const actionPrecheckBehaviorSchema: z.ZodEnum<{
  readonly [K in ActionPrecheckBehavior]: K;
}> = /* @__PURE__ */ z.enum(actionPrecheckBehaviorCodes);

/** ActionRelationshipType: http://hl7.org/fhir/ValueSet/action-relationship-type */
export const actionRelationshipTypeCodes = [
  "after",
  "after-end",
  "after-start",
  "before",
  "before-end",
  "before-start",
  "concurrent",
  "concurrent-with-end",
  "concurrent-with-start",
] as const;
export type ActionRelationshipType =
  (typeof actionRelationshipTypeCodes)[number];
export const actionRelationshipTypeSchema: z.ZodEnum<{
  readonly [K in ActionRelationshipType]: K;
}> = /* @__PURE__ */ z.enum(actionRelationshipTypeCodes);

/** ActionRequiredBehavior: http://hl7.org/fhir/ValueSet/action-required-behavior */
export const actionRequiredBehaviorCodes = [
  "could",
  "must",
  "must-unless-documented",
] as const;
export type ActionRequiredBehavior =
  (typeof actionRequiredBehaviorCodes)[number];
export const actionRequiredBehaviorSchema: z.ZodEnum<{
  readonly [K in ActionRequiredBehavior]: K;
}> = /* @__PURE__ */ z.enum(actionRequiredBehaviorCodes);

/** ActionSelectionBehavior: http://hl7.org/fhir/ValueSet/action-selection-behavior */
export const actionSelectionBehaviorCodes = [
  "all",
  "all-or-none",
  "any",
  "at-most-one",
  "exactly-one",
  "one-or-more",
] as const;
export type ActionSelectionBehavior =
  (typeof actionSelectionBehaviorCodes)[number];
export const actionSelectionBehaviorSchema: z.ZodEnum<{
  readonly [K in ActionSelectionBehavior]: K;
}> = /* @__PURE__ */ z.enum(actionSelectionBehaviorCodes);

/** AddressType: http://hl7.org/fhir/ValueSet/address-type */
export const addressTypeCodes = ["both", "physical", "postal"] as const;
export type AddressType = (typeof addressTypeCodes)[number];
export const addressTypeSchema: z.ZodEnum<{ readonly [K in AddressType]: K }> =
  /* @__PURE__ */ z.enum(addressTypeCodes);

/** AddressUse: http://hl7.org/fhir/ValueSet/address-use */
export const addressUseCodes = [
  "billing",
  "home",
  "old",
  "temp",
  "work",
] as const;
export type AddressUse = (typeof addressUseCodes)[number];
export const addressUseSchema: z.ZodEnum<{ readonly [K in AddressUse]: K }> =
  /* @__PURE__ */ z.enum(addressUseCodes);

/** AdministrativeGender: http://hl7.org/fhir/ValueSet/administrative-gender */
export const administrativeGenderCodes = [
  "female",
  "male",
  "other",
  "unknown",
] as const;
export type AdministrativeGender = (typeof administrativeGenderCodes)[number];
export const administrativeGenderSchema: z.ZodEnum<{
  readonly [K in AdministrativeGender]: K;
}> = /* @__PURE__ */ z.enum(administrativeGenderCodes);

/** AdverseEventActuality: http://hl7.org/fhir/ValueSet/adverse-event-actuality */
export const adverseEventActualityCodes = ["actual", "potential"] as const;
export type AdverseEventActuality = (typeof adverseEventActualityCodes)[number];
export const adverseEventActualitySchema: z.ZodEnum<{
  readonly [K in AdverseEventActuality]: K;
}> = /* @__PURE__ */ z.enum(adverseEventActualityCodes);

/** AggregationMode: http://hl7.org/fhir/ValueSet/resource-aggregation-mode */
export const aggregationModeCodes = [
  "bundled",
  "contained",
  "referenced",
] as const;
export type AggregationMode = (typeof aggregationModeCodes)[number];
export const aggregationModeSchema: z.ZodEnum<{
  readonly [K in AggregationMode]: K;
}> = /* @__PURE__ */ z.enum(aggregationModeCodes);

/** AllergyIntoleranceCategory: http://hl7.org/fhir/ValueSet/allergy-intolerance-category */
export const allergyIntoleranceCategoryCodes = [
  "biologic",
  "environment",
  "food",
  "medication",
] as const;
export type AllergyIntoleranceCategory =
  (typeof allergyIntoleranceCategoryCodes)[number];
export const allergyIntoleranceCategorySchema: z.ZodEnum<{
  readonly [K in AllergyIntoleranceCategory]: K;
}> = /* @__PURE__ */ z.enum(allergyIntoleranceCategoryCodes);

/** AllergyIntoleranceCriticality: http://hl7.org/fhir/ValueSet/allergy-intolerance-criticality */
export const allergyIntoleranceCriticalityCodes = [
  "high",
  "low",
  "unable-to-assess",
] as const;
export type AllergyIntoleranceCriticality =
  (typeof allergyIntoleranceCriticalityCodes)[number];
export const allergyIntoleranceCriticalitySchema: z.ZodEnum<{
  readonly [K in AllergyIntoleranceCriticality]: K;
}> = /* @__PURE__ */ z.enum(allergyIntoleranceCriticalityCodes);

/** AllergyIntoleranceSeverity: http://hl7.org/fhir/ValueSet/reaction-event-severity */
export const allergyIntoleranceSeverityCodes = [
  "mild",
  "moderate",
  "severe",
] as const;
export type AllergyIntoleranceSeverity =
  (typeof allergyIntoleranceSeverityCodes)[number];
export const allergyIntoleranceSeveritySchema: z.ZodEnum<{
  readonly [K in AllergyIntoleranceSeverity]: K;
}> = /* @__PURE__ */ z.enum(allergyIntoleranceSeverityCodes);

/** AllergyIntoleranceType: http://hl7.org/fhir/ValueSet/allergy-intolerance-type */
export const allergyIntoleranceTypeCodes = ["allergy", "intolerance"] as const;
export type AllergyIntoleranceType =
  (typeof allergyIntoleranceTypeCodes)[number];
export const allergyIntoleranceTypeSchema: z.ZodEnum<{
  readonly [K in AllergyIntoleranceType]: K;
}> = /* @__PURE__ */ z.enum(allergyIntoleranceTypeCodes);

/** AppointmentStatus: http://hl7.org/fhir/ValueSet/appointmentstatus */
export const appointmentStatusCodes = [
  "arrived",
  "booked",
  "cancelled",
  "checked-in",
  "entered-in-error",
  "fulfilled",
  "noshow",
  "pending",
  "proposed",
  "waitlist",
] as const;
export type AppointmentStatus = (typeof appointmentStatusCodes)[number];
export const appointmentStatusSchema: z.ZodEnum<{
  readonly [K in AppointmentStatus]: K;
}> = /* @__PURE__ */ z.enum(appointmentStatusCodes);

/** AssertionDirectionType: http://hl7.org/fhir/ValueSet/assert-direction-codes */
export const assertionDirectionTypeCodes = ["request", "response"] as const;
export type AssertionDirectionType =
  (typeof assertionDirectionTypeCodes)[number];
export const assertionDirectionTypeSchema: z.ZodEnum<{
  readonly [K in AssertionDirectionType]: K;
}> = /* @__PURE__ */ z.enum(assertionDirectionTypeCodes);

/** AssertionOperatorType: http://hl7.org/fhir/ValueSet/assert-operator-codes */
export const assertionOperatorTypeCodes = [
  "contains",
  "empty",
  "equals",
  "eval",
  "greaterThan",
  "in",
  "lessThan",
  "notContains",
  "notEmpty",
  "notEquals",
  "notIn",
] as const;
export type AssertionOperatorType = (typeof assertionOperatorTypeCodes)[number];
export const assertionOperatorTypeSchema: z.ZodEnum<{
  readonly [K in AssertionOperatorType]: K;
}> = /* @__PURE__ */ z.enum(assertionOperatorTypeCodes);

/** AssertionResponseTypes: http://hl7.org/fhir/ValueSet/assert-response-code-types */
export const assertionResponseTypesCodes = [
  "bad",
  "conflict",
  "created",
  "forbidden",
  "gone",
  "methodNotAllowed",
  "noContent",
  "notFound",
  "notModified",
  "okay",
  "preconditionFailed",
  "unprocessable",
] as const;
export type AssertionResponseTypes =
  (typeof assertionResponseTypesCodes)[number];
export const assertionResponseTypesSchema: z.ZodEnum<{
  readonly [K in AssertionResponseTypes]: K;
}> = /* @__PURE__ */ z.enum(assertionResponseTypesCodes);

/** AuditEventAction: http://hl7.org/fhir/ValueSet/audit-event-action */
export const auditEventActionCodes = ["C", "D", "E", "R", "U"] as const;
export type AuditEventAction = (typeof auditEventActionCodes)[number];
export const auditEventActionSchema: z.ZodEnum<{
  readonly [K in AuditEventAction]: K;
}> = /* @__PURE__ */ z.enum(auditEventActionCodes);

/** AuditEventAgentNetworkType: http://hl7.org/fhir/ValueSet/network-type */
export const auditEventAgentNetworkTypeCodes = [
  "1",
  "2",
  "3",
  "4",
  "5",
] as const;
export type AuditEventAgentNetworkType =
  (typeof auditEventAgentNetworkTypeCodes)[number];
export const auditEventAgentNetworkTypeSchema: z.ZodEnum<{
  readonly [K in AuditEventAgentNetworkType]: K;
}> = /* @__PURE__ */ z.enum(auditEventAgentNetworkTypeCodes);

/** AuditEventOutcome: http://hl7.org/fhir/ValueSet/audit-event-outcome */
export const auditEventOutcomeCodes = ["0", "12", "4", "8"] as const;
export type AuditEventOutcome = (typeof auditEventOutcomeCodes)[number];
export const auditEventOutcomeSchema: z.ZodEnum<{
  readonly [K in AuditEventOutcome]: K;
}> = /* @__PURE__ */ z.enum(auditEventOutcomeCodes);

/** BindingStrength: http://hl7.org/fhir/ValueSet/binding-strength */
export const bindingStrengthCodes = [
  "example",
  "extensible",
  "preferred",
  "required",
] as const;
export type BindingStrength = (typeof bindingStrengthCodes)[number];
export const bindingStrengthSchema: z.ZodEnum<{
  readonly [K in BindingStrength]: K;
}> = /* @__PURE__ */ z.enum(bindingStrengthCodes);

/** BiologicallyDerivedProductCategory: http://hl7.org/fhir/ValueSet/product-category */
export const biologicallyDerivedProductCategoryCodes = [
  "biologicalAgent",
  "cells",
  "fluid",
  "organ",
  "tissue",
] as const;
export type BiologicallyDerivedProductCategory =
  (typeof biologicallyDerivedProductCategoryCodes)[number];
export const biologicallyDerivedProductCategorySchema: z.ZodEnum<{
  readonly [K in BiologicallyDerivedProductCategory]: K;
}> = /* @__PURE__ */ z.enum(biologicallyDerivedProductCategoryCodes);

/** BiologicallyDerivedProductStatus: http://hl7.org/fhir/ValueSet/product-status */
export const biologicallyDerivedProductStatusCodes = [
  "available",
  "unavailable",
] as const;
export type BiologicallyDerivedProductStatus =
  (typeof biologicallyDerivedProductStatusCodes)[number];
export const biologicallyDerivedProductStatusSchema: z.ZodEnum<{
  readonly [K in BiologicallyDerivedProductStatus]: K;
}> = /* @__PURE__ */ z.enum(biologicallyDerivedProductStatusCodes);

/** BiologicallyDerivedProductStorageScale: http://hl7.org/fhir/ValueSet/product-storage-scale */
export const biologicallyDerivedProductStorageScaleCodes = [
  "celsius",
  "farenheit",
  "kelvin",
] as const;
export type BiologicallyDerivedProductStorageScale =
  (typeof biologicallyDerivedProductStorageScaleCodes)[number];
export const biologicallyDerivedProductStorageScaleSchema: z.ZodEnum<{
  readonly [K in BiologicallyDerivedProductStorageScale]: K;
}> = /* @__PURE__ */ z.enum(biologicallyDerivedProductStorageScaleCodes);

/** BundleType: http://hl7.org/fhir/ValueSet/bundle-type */
export const bundleTypeCodes = [
  "batch",
  "batch-response",
  "collection",
  "document",
  "history",
  "message",
  "searchset",
  "transaction",
  "transaction-response",
] as const;
export type BundleType = (typeof bundleTypeCodes)[number];
export const bundleTypeSchema: z.ZodEnum<{ readonly [K in BundleType]: K }> =
  /* @__PURE__ */ z.enum(bundleTypeCodes);

/** CapabilityStatementKind: http://hl7.org/fhir/ValueSet/capability-statement-kind */
export const capabilityStatementKindCodes = [
  "capability",
  "instance",
  "requirements",
] as const;
export type CapabilityStatementKind =
  (typeof capabilityStatementKindCodes)[number];
export const capabilityStatementKindSchema: z.ZodEnum<{
  readonly [K in CapabilityStatementKind]: K;
}> = /* @__PURE__ */ z.enum(capabilityStatementKindCodes);

/** Care Plan Activity Kind: http://hl7.org/fhir/ValueSet/care-plan-activity-kind */
export const carePlanActivityKindCodes = [
  "Appointment",
  "CommunicationRequest",
  "DeviceRequest",
  "MedicationRequest",
  "NutritionOrder",
  "ServiceRequest",
  "Task",
  "VisionPrescription",
] as const;
export type CarePlanActivityKind = (typeof carePlanActivityKindCodes)[number];
export const carePlanActivityKindSchema: z.ZodEnum<{
  readonly [K in CarePlanActivityKind]: K;
}> = /* @__PURE__ */ z.enum(carePlanActivityKindCodes);

/** CarePlanActivityStatus: http://hl7.org/fhir/ValueSet/care-plan-activity-status */
export const carePlanActivityStatusCodes = [
  "cancelled",
  "completed",
  "entered-in-error",
  "in-progress",
  "not-started",
  "on-hold",
  "scheduled",
  "stopped",
  "unknown",
] as const;
export type CarePlanActivityStatus =
  (typeof carePlanActivityStatusCodes)[number];
export const carePlanActivityStatusSchema: z.ZodEnum<{
  readonly [K in CarePlanActivityStatus]: K;
}> = /* @__PURE__ */ z.enum(carePlanActivityStatusCodes);

/** Care Plan Intent: http://hl7.org/fhir/ValueSet/care-plan-intent */
export const carePlanIntentCodes = [
  "option",
  "order",
  "plan",
  "proposal",
] as const;
export type CarePlanIntent = (typeof carePlanIntentCodes)[number];
export const carePlanIntentSchema: z.ZodEnum<{
  readonly [K in CarePlanIntent]: K;
}> = /* @__PURE__ */ z.enum(carePlanIntentCodes);

/** CareTeamStatus: http://hl7.org/fhir/ValueSet/care-team-status */
export const careTeamStatusCodes = [
  "active",
  "entered-in-error",
  "inactive",
  "proposed",
  "suspended",
] as const;
export type CareTeamStatus = (typeof careTeamStatusCodes)[number];
export const careTeamStatusSchema: z.ZodEnum<{
  readonly [K in CareTeamStatus]: K;
}> = /* @__PURE__ */ z.enum(careTeamStatusCodes);

/** CatalogEntryRelationType: http://hl7.org/fhir/ValueSet/relation-type */
export const catalogEntryRelationTypeCodes = [
  "is-replaced-by",
  "triggers",
] as const;
export type CatalogEntryRelationType =
  (typeof catalogEntryRelationTypeCodes)[number];
export const catalogEntryRelationTypeSchema: z.ZodEnum<{
  readonly [K in CatalogEntryRelationType]: K;
}> = /* @__PURE__ */ z.enum(catalogEntryRelationTypeCodes);

/** ChargeItemStatus: http://hl7.org/fhir/ValueSet/chargeitem-status */
export const chargeItemStatusCodes = [
  "aborted",
  "billable",
  "billed",
  "entered-in-error",
  "not-billable",
  "planned",
  "unknown",
] as const;
export type ChargeItemStatus = (typeof chargeItemStatusCodes)[number];
export const chargeItemStatusSchema: z.ZodEnum<{
  readonly [K in ChargeItemStatus]: K;
}> = /* @__PURE__ */ z.enum(chargeItemStatusCodes);

/** Use: http://hl7.org/fhir/ValueSet/claim-use */
export const claimUseCodes = [
  "claim",
  "preauthorization",
  "predetermination",
] as const;
export type ClaimUse = (typeof claimUseCodes)[number];
export const claimUseSchema: z.ZodEnum<{ readonly [K in ClaimUse]: K }> =
  /* @__PURE__ */ z.enum(claimUseCodes);

/** Clinical Impression Status: http://hl7.org/fhir/ValueSet/clinicalimpression-status */
export const clinicalImpressionStatusCodes = [
  "completed",
  "entered-in-error",
  "in-progress",
] as const;
export type ClinicalImpressionStatus =
  (typeof clinicalImpressionStatusCodes)[number];
export const clinicalImpressionStatusSchema: z.ZodEnum<{
  readonly [K in ClinicalImpressionStatus]: K;
}> = /* @__PURE__ */ z.enum(clinicalImpressionStatusCodes);

/** CodeSearchSupport: http://hl7.org/fhir/ValueSet/code-search-support */
export const codeSearchSupportCodes = ["all", "explicit"] as const;
export type CodeSearchSupport = (typeof codeSearchSupportCodes)[number];
export const codeSearchSupportSchema: z.ZodEnum<{
  readonly [K in CodeSearchSupport]: K;
}> = /* @__PURE__ */ z.enum(codeSearchSupportCodes);

/** CodeSystemContentMode: http://hl7.org/fhir/ValueSet/codesystem-content-mode */
export const codeSystemContentModeCodes = [
  "complete",
  "example",
  "fragment",
  "not-present",
  "supplement",
] as const;
export type CodeSystemContentMode = (typeof codeSystemContentModeCodes)[number];
export const codeSystemContentModeSchema: z.ZodEnum<{
  readonly [K in CodeSystemContentMode]: K;
}> = /* @__PURE__ */ z.enum(codeSystemContentModeCodes);

/** CodeSystemHierarchyMeaning: http://hl7.org/fhir/ValueSet/codesystem-hierarchy-meaning */
export const codeSystemHierarchyMeaningCodes = [
  "classified-with",
  "grouped-by",
  "is-a",
  "part-of",
] as const;
export type CodeSystemHierarchyMeaning =
  (typeof codeSystemHierarchyMeaningCodes)[number];
export const codeSystemHierarchyMeaningSchema: z.ZodEnum<{
  readonly [K in CodeSystemHierarchyMeaning]: K;
}> = /* @__PURE__ */ z.enum(codeSystemHierarchyMeaningCodes);

/** CompartmentType: http://hl7.org/fhir/ValueSet/compartment-type */
export const compartmentTypeCodes = [
  "Device",
  "Encounter",
  "Patient",
  "Practitioner",
  "RelatedPerson",
] as const;
export type CompartmentType = (typeof compartmentTypeCodes)[number];
export const compartmentTypeSchema: z.ZodEnum<{
  readonly [K in CompartmentType]: K;
}> = /* @__PURE__ */ z.enum(compartmentTypeCodes);

/** CompositionAttestationMode: http://hl7.org/fhir/ValueSet/composition-attestation-mode */
export const compositionAttestationModeCodes = [
  "legal",
  "official",
  "personal",
  "professional",
] as const;
export type CompositionAttestationMode =
  (typeof compositionAttestationModeCodes)[number];
export const compositionAttestationModeSchema: z.ZodEnum<{
  readonly [K in CompositionAttestationMode]: K;
}> = /* @__PURE__ */ z.enum(compositionAttestationModeCodes);

/** CompositionStatus: http://hl7.org/fhir/ValueSet/composition-status */
export const compositionStatusCodes = [
  "amended",
  "entered-in-error",
  "final",
  "preliminary",
] as const;
export type CompositionStatus = (typeof compositionStatusCodes)[number];
export const compositionStatusSchema: z.ZodEnum<{
  readonly [K in CompositionStatus]: K;
}> = /* @__PURE__ */ z.enum(compositionStatusCodes);

/** ConceptMapEquivalence: http://hl7.org/fhir/ValueSet/concept-map-equivalence */
export const conceptMapEquivalenceCodes = [
  "disjoint",
  "equal",
  "equivalent",
  "inexact",
  "narrower",
  "relatedto",
  "specializes",
  "subsumes",
  "unmatched",
  "wider",
] as const;
export type ConceptMapEquivalence = (typeof conceptMapEquivalenceCodes)[number];
export const conceptMapEquivalenceSchema: z.ZodEnum<{
  readonly [K in ConceptMapEquivalence]: K;
}> = /* @__PURE__ */ z.enum(conceptMapEquivalenceCodes);

/** ConceptMapGroupUnmappedMode: http://hl7.org/fhir/ValueSet/conceptmap-unmapped-mode */
export const conceptMapGroupUnmappedModeCodes = [
  "fixed",
  "other-map",
  "provided",
] as const;
export type ConceptMapGroupUnmappedMode =
  (typeof conceptMapGroupUnmappedModeCodes)[number];
export const conceptMapGroupUnmappedModeSchema: z.ZodEnum<{
  readonly [K in ConceptMapGroupUnmappedMode]: K;
}> = /* @__PURE__ */ z.enum(conceptMapGroupUnmappedModeCodes);

/** ConditionalDeleteStatus: http://hl7.org/fhir/ValueSet/conditional-delete-status */
export const conditionalDeleteStatusCodes = [
  "multiple",
  "not-supported",
  "single",
] as const;
export type ConditionalDeleteStatus =
  (typeof conditionalDeleteStatusCodes)[number];
export const conditionalDeleteStatusSchema: z.ZodEnum<{
  readonly [K in ConditionalDeleteStatus]: K;
}> = /* @__PURE__ */ z.enum(conditionalDeleteStatusCodes);

/** ConditionalReadStatus: http://hl7.org/fhir/ValueSet/conditional-read-status */
export const conditionalReadStatusCodes = [
  "full-support",
  "modified-since",
  "not-match",
  "not-supported",
] as const;
export type ConditionalReadStatus = (typeof conditionalReadStatusCodes)[number];
export const conditionalReadStatusSchema: z.ZodEnum<{
  readonly [K in ConditionalReadStatus]: K;
}> = /* @__PURE__ */ z.enum(conditionalReadStatusCodes);

/** ConsentDataMeaning: http://hl7.org/fhir/ValueSet/consent-data-meaning */
export const consentDataMeaningCodes = [
  "authoredby",
  "dependents",
  "instance",
  "related",
] as const;
export type ConsentDataMeaning = (typeof consentDataMeaningCodes)[number];
export const consentDataMeaningSchema: z.ZodEnum<{
  readonly [K in ConsentDataMeaning]: K;
}> = /* @__PURE__ */ z.enum(consentDataMeaningCodes);

/** ConsentProvisionType: http://hl7.org/fhir/ValueSet/consent-provision-type */
export const consentProvisionTypeCodes = ["deny", "permit"] as const;
export type ConsentProvisionType = (typeof consentProvisionTypeCodes)[number];
export const consentProvisionTypeSchema: z.ZodEnum<{
  readonly [K in ConsentProvisionType]: K;
}> = /* @__PURE__ */ z.enum(consentProvisionTypeCodes);

/** ConsentState: http://hl7.org/fhir/ValueSet/consent-state-codes */
export const consentStateCodes = [
  "active",
  "draft",
  "entered-in-error",
  "inactive",
  "proposed",
  "rejected",
] as const;
export type ConsentState = (typeof consentStateCodes)[number];
export const consentStateSchema: z.ZodEnum<{
  readonly [K in ConsentState]: K;
}> = /* @__PURE__ */ z.enum(consentStateCodes);

/** ConstraintSeverity: http://hl7.org/fhir/ValueSet/constraint-severity */
export const constraintSeverityCodes = ["error", "warning"] as const;
export type ConstraintSeverity = (typeof constraintSeverityCodes)[number];
export const constraintSeveritySchema: z.ZodEnum<{
  readonly [K in ConstraintSeverity]: K;
}> = /* @__PURE__ */ z.enum(constraintSeverityCodes);

/** ContactPointSystem: http://hl7.org/fhir/ValueSet/contact-point-system */
export const contactPointSystemCodes = [
  "email",
  "fax",
  "other",
  "pager",
  "phone",
  "sms",
  "url",
] as const;
export type ContactPointSystem = (typeof contactPointSystemCodes)[number];
export const contactPointSystemSchema: z.ZodEnum<{
  readonly [K in ContactPointSystem]: K;
}> = /* @__PURE__ */ z.enum(contactPointSystemCodes);

/** ContactPointUse: http://hl7.org/fhir/ValueSet/contact-point-use */
export const contactPointUseCodes = [
  "home",
  "mobile",
  "old",
  "temp",
  "work",
] as const;
export type ContactPointUse = (typeof contactPointUseCodes)[number];
export const contactPointUseSchema: z.ZodEnum<{
  readonly [K in ContactPointUse]: K;
}> = /* @__PURE__ */ z.enum(contactPointUseCodes);

/** Contract Resource Publication Status codes: http://hl7.org/fhir/ValueSet/contract-publicationstatus */
export const contractResourcePublicationStatusCodes = [
  "amended",
  "appended",
  "cancelled",
  "disputed",
  "entered-in-error",
  "executable",
  "executed",
  "negotiable",
  "offered",
  "policy",
  "rejected",
  "renewed",
  "resolved",
  "revoked",
  "terminated",
] as const;
export type ContractResourcePublicationStatus =
  (typeof contractResourcePublicationStatusCodes)[number];
export const contractResourcePublicationStatusSchema: z.ZodEnum<{
  readonly [K in ContractResourcePublicationStatus]: K;
}> = /* @__PURE__ */ z.enum(contractResourcePublicationStatusCodes);

/** Contract Resource Status Codes: http://hl7.org/fhir/ValueSet/contract-status */
export const contractResourceStatusCodes = [
  "amended",
  "appended",
  "cancelled",
  "disputed",
  "entered-in-error",
  "executable",
  "executed",
  "negotiable",
  "offered",
  "policy",
  "rejected",
  "renewed",
  "resolved",
  "revoked",
  "terminated",
] as const;
export type ContractResourceStatus =
  (typeof contractResourceStatusCodes)[number];
export const contractResourceStatusSchema: z.ZodEnum<{
  readonly [K in ContractResourceStatus]: K;
}> = /* @__PURE__ */ z.enum(contractResourceStatusCodes);

/** ContributorType: http://hl7.org/fhir/ValueSet/contributor-type */
export const contributorTypeCodes = [
  "author",
  "editor",
  "endorser",
  "reviewer",
] as const;
export type ContributorType = (typeof contributorTypeCodes)[number];
export const contributorTypeSchema: z.ZodEnum<{
  readonly [K in ContributorType]: K;
}> = /* @__PURE__ */ z.enum(contributorTypeCodes);

/** DaysOfWeek: http://hl7.org/fhir/ValueSet/days-of-week */
export const daysOfWeekCodes = [
  "fri",
  "mon",
  "sat",
  "sun",
  "thu",
  "tue",
  "wed",
] as const;
export type DaysOfWeek = (typeof daysOfWeekCodes)[number];
export const daysOfWeekSchema: z.ZodEnum<{ readonly [K in DaysOfWeek]: K }> =
  /* @__PURE__ */ z.enum(daysOfWeekCodes);

/** DetectedIssueSeverity: http://hl7.org/fhir/ValueSet/detectedissue-severity */
export const detectedIssueSeverityCodes = ["high", "low", "moderate"] as const;
export type DetectedIssueSeverity = (typeof detectedIssueSeverityCodes)[number];
export const detectedIssueSeveritySchema: z.ZodEnum<{
  readonly [K in DetectedIssueSeverity]: K;
}> = /* @__PURE__ */ z.enum(detectedIssueSeverityCodes);

/** DeviceMetricCalibrationState: http://hl7.org/fhir/ValueSet/metric-calibration-state */
export const deviceMetricCalibrationStateCodes = [
  "calibrated",
  "calibration-required",
  "not-calibrated",
  "unspecified",
] as const;
export type DeviceMetricCalibrationState =
  (typeof deviceMetricCalibrationStateCodes)[number];
export const deviceMetricCalibrationStateSchema: z.ZodEnum<{
  readonly [K in DeviceMetricCalibrationState]: K;
}> = /* @__PURE__ */ z.enum(deviceMetricCalibrationStateCodes);

/** DeviceMetricCalibrationType: http://hl7.org/fhir/ValueSet/metric-calibration-type */
export const deviceMetricCalibrationTypeCodes = [
  "gain",
  "offset",
  "two-point",
  "unspecified",
] as const;
export type DeviceMetricCalibrationType =
  (typeof deviceMetricCalibrationTypeCodes)[number];
export const deviceMetricCalibrationTypeSchema: z.ZodEnum<{
  readonly [K in DeviceMetricCalibrationType]: K;
}> = /* @__PURE__ */ z.enum(deviceMetricCalibrationTypeCodes);

/** DeviceMetricCategory: http://hl7.org/fhir/ValueSet/metric-category */
export const deviceMetricCategoryCodes = [
  "calculation",
  "measurement",
  "setting",
  "unspecified",
] as const;
export type DeviceMetricCategory = (typeof deviceMetricCategoryCodes)[number];
export const deviceMetricCategorySchema: z.ZodEnum<{
  readonly [K in DeviceMetricCategory]: K;
}> = /* @__PURE__ */ z.enum(deviceMetricCategoryCodes);

/** DeviceMetricColor: http://hl7.org/fhir/ValueSet/metric-color */
export const deviceMetricColorCodes = [
  "black",
  "blue",
  "cyan",
  "green",
  "magenta",
  "red",
  "white",
  "yellow",
] as const;
export type DeviceMetricColor = (typeof deviceMetricColorCodes)[number];
export const deviceMetricColorSchema: z.ZodEnum<{
  readonly [K in DeviceMetricColor]: K;
}> = /* @__PURE__ */ z.enum(deviceMetricColorCodes);

/** DeviceMetricOperationalStatus: http://hl7.org/fhir/ValueSet/metric-operational-status */
export const deviceMetricOperationalStatusCodes = [
  "entered-in-error",
  "off",
  "on",
  "standby",
] as const;
export type DeviceMetricOperationalStatus =
  (typeof deviceMetricOperationalStatusCodes)[number];
export const deviceMetricOperationalStatusSchema: z.ZodEnum<{
  readonly [K in DeviceMetricOperationalStatus]: K;
}> = /* @__PURE__ */ z.enum(deviceMetricOperationalStatusCodes);

/** DeviceNameType: http://hl7.org/fhir/ValueSet/device-nametype */
export const deviceNameTypeCodes = [
  "manufacturer-name",
  "model-name",
  "other",
  "patient-reported-name",
  "udi-label-name",
  "user-friendly-name",
] as const;
export type DeviceNameType = (typeof deviceNameTypeCodes)[number];
export const deviceNameTypeSchema: z.ZodEnum<{
  readonly [K in DeviceNameType]: K;
}> = /* @__PURE__ */ z.enum(deviceNameTypeCodes);

/** DeviceUseStatementStatus: http://hl7.org/fhir/ValueSet/device-statement-status */
export const deviceUseStatementStatusCodes = [
  "active",
  "completed",
  "entered-in-error",
  "intended",
  "on-hold",
  "stopped",
] as const;
export type DeviceUseStatementStatus =
  (typeof deviceUseStatementStatusCodes)[number];
export const deviceUseStatementStatusSchema: z.ZodEnum<{
  readonly [K in DeviceUseStatementStatus]: K;
}> = /* @__PURE__ */ z.enum(deviceUseStatementStatusCodes);

/** DiagnosticReportStatus: http://hl7.org/fhir/ValueSet/diagnostic-report-status */
export const diagnosticReportStatusCodes = [
  "amended",
  "appended",
  "cancelled",
  "corrected",
  "entered-in-error",
  "final",
  "partial",
  "preliminary",
  "registered",
  "unknown",
] as const;
export type DiagnosticReportStatus =
  (typeof diagnosticReportStatusCodes)[number];
export const diagnosticReportStatusSchema: z.ZodEnum<{
  readonly [K in DiagnosticReportStatus]: K;
}> = /* @__PURE__ */ z.enum(diagnosticReportStatusCodes);

/** DiscriminatorType: http://hl7.org/fhir/ValueSet/discriminator-type */
export const discriminatorTypeCodes = [
  "exists",
  "pattern",
  "profile",
  "type",
  "value",
] as const;
export type DiscriminatorType = (typeof discriminatorTypeCodes)[number];
export const discriminatorTypeSchema: z.ZodEnum<{
  readonly [K in DiscriminatorType]: K;
}> = /* @__PURE__ */ z.enum(discriminatorTypeCodes);

/** DocumentMode: http://hl7.org/fhir/ValueSet/document-mode */
export const documentModeCodes = ["consumer", "producer"] as const;
export type DocumentMode = (typeof documentModeCodes)[number];
export const documentModeSchema: z.ZodEnum<{
  readonly [K in DocumentMode]: K;
}> = /* @__PURE__ */ z.enum(documentModeCodes);

/** DocumentReferenceStatus: http://hl7.org/fhir/ValueSet/document-reference-status */
export const documentReferenceStatusCodes = [
  "current",
  "entered-in-error",
  "superseded",
] as const;
export type DocumentReferenceStatus =
  (typeof documentReferenceStatusCodes)[number];
export const documentReferenceStatusSchema: z.ZodEnum<{
  readonly [K in DocumentReferenceStatus]: K;
}> = /* @__PURE__ */ z.enum(documentReferenceStatusCodes);

/** DocumentRelationshipType: http://hl7.org/fhir/ValueSet/document-relationship-type */
export const documentRelationshipTypeCodes = [
  "appends",
  "replaces",
  "signs",
  "transforms",
] as const;
export type DocumentRelationshipType =
  (typeof documentRelationshipTypeCodes)[number];
export const documentRelationshipTypeSchema: z.ZodEnum<{
  readonly [K in DocumentRelationshipType]: K;
}> = /* @__PURE__ */ z.enum(documentRelationshipTypeCodes);

/** EligibilityRequestPurpose: http://hl7.org/fhir/ValueSet/eligibilityrequest-purpose */
export const eligibilityRequestPurposeCodes = [
  "auth-requirements",
  "benefits",
  "discovery",
  "validation",
] as const;
export type EligibilityRequestPurpose =
  (typeof eligibilityRequestPurposeCodes)[number];
export const eligibilityRequestPurposeSchema: z.ZodEnum<{
  readonly [K in EligibilityRequestPurpose]: K;
}> = /* @__PURE__ */ z.enum(eligibilityRequestPurposeCodes);

/** EligibilityResponsePurpose: http://hl7.org/fhir/ValueSet/eligibilityresponse-purpose */
export const eligibilityResponsePurposeCodes = [
  "auth-requirements",
  "benefits",
  "discovery",
  "validation",
] as const;
export type EligibilityResponsePurpose =
  (typeof eligibilityResponsePurposeCodes)[number];
export const eligibilityResponsePurposeSchema: z.ZodEnum<{
  readonly [K in EligibilityResponsePurpose]: K;
}> = /* @__PURE__ */ z.enum(eligibilityResponsePurposeCodes);

/** EnableWhenBehavior: http://hl7.org/fhir/ValueSet/questionnaire-enable-behavior */
export const enableWhenBehaviorCodes = ["all", "any"] as const;
export type EnableWhenBehavior = (typeof enableWhenBehaviorCodes)[number];
export const enableWhenBehaviorSchema: z.ZodEnum<{
  readonly [K in EnableWhenBehavior]: K;
}> = /* @__PURE__ */ z.enum(enableWhenBehaviorCodes);

/** EncounterLocationStatus: http://hl7.org/fhir/ValueSet/encounter-location-status */
export const encounterLocationStatusCodes = [
  "active",
  "completed",
  "planned",
  "reserved",
] as const;
export type EncounterLocationStatus =
  (typeof encounterLocationStatusCodes)[number];
export const encounterLocationStatusSchema: z.ZodEnum<{
  readonly [K in EncounterLocationStatus]: K;
}> = /* @__PURE__ */ z.enum(encounterLocationStatusCodes);

/** EncounterStatus: http://hl7.org/fhir/ValueSet/encounter-status */
export const encounterStatusCodes = [
  "arrived",
  "cancelled",
  "entered-in-error",
  "finished",
  "in-progress",
  "onleave",
  "planned",
  "triaged",
  "unknown",
] as const;
export type EncounterStatus = (typeof encounterStatusCodes)[number];
export const encounterStatusSchema: z.ZodEnum<{
  readonly [K in EncounterStatus]: K;
}> = /* @__PURE__ */ z.enum(encounterStatusCodes);

/** EndpointStatus: http://hl7.org/fhir/ValueSet/endpoint-status */
export const endpointStatusCodes = [
  "active",
  "entered-in-error",
  "error",
  "off",
  "suspended",
  "test",
] as const;
export type EndpointStatus = (typeof endpointStatusCodes)[number];
export const endpointStatusSchema: z.ZodEnum<{
  readonly [K in EndpointStatus]: K;
}> = /* @__PURE__ */ z.enum(endpointStatusCodes);

/** EpisodeOfCareStatus: http://hl7.org/fhir/ValueSet/episode-of-care-status */
export const episodeOfCareStatusCodes = [
  "active",
  "cancelled",
  "entered-in-error",
  "finished",
  "onhold",
  "planned",
  "waitlist",
] as const;
export type EpisodeOfCareStatus = (typeof episodeOfCareStatusCodes)[number];
export const episodeOfCareStatusSchema: z.ZodEnum<{
  readonly [K in EpisodeOfCareStatus]: K;
}> = /* @__PURE__ */ z.enum(episodeOfCareStatusCodes);

/** EventCapabilityMode: http://hl7.org/fhir/ValueSet/event-capability-mode */
export const eventCapabilityModeCodes = ["receiver", "sender"] as const;
export type EventCapabilityMode = (typeof eventCapabilityModeCodes)[number];
export const eventCapabilityModeSchema: z.ZodEnum<{
  readonly [K in EventCapabilityMode]: K;
}> = /* @__PURE__ */ z.enum(eventCapabilityModeCodes);

/** EventStatus: http://hl7.org/fhir/ValueSet/event-status */
export const eventStatusCodes = [
  "completed",
  "entered-in-error",
  "in-progress",
  "not-done",
  "on-hold",
  "preparation",
  "stopped",
  "unknown",
] as const;
export type EventStatus = (typeof eventStatusCodes)[number];
export const eventStatusSchema: z.ZodEnum<{ readonly [K in EventStatus]: K }> =
  /* @__PURE__ */ z.enum(eventStatusCodes);

/** EventTiming: http://hl7.org/fhir/ValueSet/event-timing */
export const eventTimingCodes = [
  "AC",
  "ACD",
  "ACM",
  "ACV",
  "AFT",
  "AFT.early",
  "AFT.late",
  "C",
  "CD",
  "CM",
  "CV",
  "EVE",
  "EVE.early",
  "EVE.late",
  "HS",
  "MORN",
  "MORN.early",
  "MORN.late",
  "NIGHT",
  "NOON",
  "PC",
  "PCD",
  "PCM",
  "PCV",
  "PHS",
  "WAKE",
] as const;
export type EventTiming = (typeof eventTimingCodes)[number];
export const eventTimingSchema: z.ZodEnum<{ readonly [K in EventTiming]: K }> =
  /* @__PURE__ */ z.enum(eventTimingCodes);

/** EvidenceVariableType: http://hl7.org/fhir/ValueSet/variable-type */
export const evidenceVariableTypeCodes = [
  "continuous",
  "descriptive",
  "dichotomous",
] as const;
export type EvidenceVariableType = (typeof evidenceVariableTypeCodes)[number];
export const evidenceVariableTypeSchema: z.ZodEnum<{
  readonly [K in EvidenceVariableType]: K;
}> = /* @__PURE__ */ z.enum(evidenceVariableTypeCodes);

/** ExampleScenarioActorType: http://hl7.org/fhir/ValueSet/examplescenario-actor-type */
export const exampleScenarioActorTypeCodes = ["entity", "person"] as const;
export type ExampleScenarioActorType =
  (typeof exampleScenarioActorTypeCodes)[number];
export const exampleScenarioActorTypeSchema: z.ZodEnum<{
  readonly [K in ExampleScenarioActorType]: K;
}> = /* @__PURE__ */ z.enum(exampleScenarioActorTypeCodes);

/** ExplanationOfBenefitStatus: http://hl7.org/fhir/ValueSet/explanationofbenefit-status */
export const explanationOfBenefitStatusCodes = [
  "active",
  "cancelled",
  "draft",
  "entered-in-error",
] as const;
export type ExplanationOfBenefitStatus =
  (typeof explanationOfBenefitStatusCodes)[number];
export const explanationOfBenefitStatusSchema: z.ZodEnum<{
  readonly [K in ExplanationOfBenefitStatus]: K;
}> = /* @__PURE__ */ z.enum(explanationOfBenefitStatusCodes);

/** ExposureState: http://hl7.org/fhir/ValueSet/exposure-state */
export const exposureStateCodes = ["exposure", "exposure-alternative"] as const;
export type ExposureState = (typeof exposureStateCodes)[number];
export const exposureStateSchema: z.ZodEnum<{
  readonly [K in ExposureState]: K;
}> = /* @__PURE__ */ z.enum(exposureStateCodes);

/** ExtensionContextType: http://hl7.org/fhir/ValueSet/extension-context-type */
export const extensionContextTypeCodes = [
  "element",
  "extension",
  "fhirpath",
] as const;
export type ExtensionContextType = (typeof extensionContextTypeCodes)[number];
export const extensionContextTypeSchema: z.ZodEnum<{
  readonly [K in ExtensionContextType]: K;
}> = /* @__PURE__ */ z.enum(extensionContextTypeCodes);

/** FamilyHistoryStatus: http://hl7.org/fhir/ValueSet/history-status */
export const familyHistoryStatusCodes = [
  "completed",
  "entered-in-error",
  "health-unknown",
  "partial",
] as const;
export type FamilyHistoryStatus = (typeof familyHistoryStatusCodes)[number];
export const familyHistoryStatusSchema: z.ZodEnum<{
  readonly [K in FamilyHistoryStatus]: K;
}> = /* @__PURE__ */ z.enum(familyHistoryStatusCodes);

/** FHIRAllTypes: http://hl7.org/fhir/ValueSet/all-types */
export const fhirAllTypesCodes = [
  "Account",
  "ActivityDefinition",
  "Address",
  "AdverseEvent",
  "Age",
  "AllergyIntolerance",
  "Annotation",
  "Any",
  "Appointment",
  "AppointmentResponse",
  "Attachment",
  "AuditEvent",
  "BackboneElement",
  "Basic",
  "Binary",
  "BiologicallyDerivedProduct",
  "BodyStructure",
  "Bundle",
  "CapabilityStatement",
  "CarePlan",
  "CareTeam",
  "CatalogEntry",
  "ChargeItem",
  "ChargeItemDefinition",
  "Claim",
  "ClaimResponse",
  "ClinicalImpression",
  "CodeSystem",
  "CodeableConcept",
  "Coding",
  "Communication",
  "CommunicationRequest",
  "CompartmentDefinition",
  "Composition",
  "ConceptMap",
  "Condition",
  "Consent",
  "ContactDetail",
  "ContactPoint",
  "Contract",
  "Contributor",
  "Count",
  "Coverage",
  "CoverageEligibilityRequest",
  "CoverageEligibilityResponse",
  "DataRequirement",
  "DetectedIssue",
  "Device",
  "DeviceDefinition",
  "DeviceMetric",
  "DeviceRequest",
  "DeviceUseStatement",
  "DiagnosticReport",
  "Distance",
  "DocumentManifest",
  "DocumentReference",
  "DomainResource",
  "Dosage",
  "Duration",
  "EffectEvidenceSynthesis",
  "Element",
  "ElementDefinition",
  "Encounter",
  "Endpoint",
  "EnrollmentRequest",
  "EnrollmentResponse",
  "EpisodeOfCare",
  "EventDefinition",
  "Evidence",
  "EvidenceVariable",
  "ExampleScenario",
  "ExplanationOfBenefit",
  "Expression",
  "Extension",
  "FamilyMemberHistory",
  "Flag",
  "Goal",
  "GraphDefinition",
  "Group",
  "GuidanceResponse",
  "HealthcareService",
  "HumanName",
  "Identifier",
  "ImagingStudy",
  "Immunization",
  "ImmunizationEvaluation",
  "ImmunizationRecommendation",
  "ImplementationGuide",
  "InsurancePlan",
  "Invoice",
  "Library",
  "Linkage",
  "List",
  "Location",
  "MarketingStatus",
  "Measure",
  "MeasureReport",
  "Media",
  "Medication",
  "MedicationAdministration",
  "MedicationDispense",
  "MedicationKnowledge",
  "MedicationRequest",
  "MedicationStatement",
  "MedicinalProduct",
  "MedicinalProductAuthorization",
  "MedicinalProductContraindication",
  "MedicinalProductIndication",
  "MedicinalProductIngredient",
  "MedicinalProductInteraction",
  "MedicinalProductManufactured",
  "MedicinalProductPackaged",
  "MedicinalProductPharmaceutical",
  "MedicinalProductUndesirableEffect",
  "MessageDefinition",
  "MessageHeader",
  "Meta",
  "MolecularSequence",
  "Money",
  "MoneyQuantity",
  "NamingSystem",
  "Narrative",
  "NutritionOrder",
  "Observation",
  "ObservationDefinition",
  "OperationDefinition",
  "OperationOutcome",
  "Organization",
  "OrganizationAffiliation",
  "ParameterDefinition",
  "Parameters",
  "Patient",
  "PaymentNotice",
  "PaymentReconciliation",
  "Period",
  "Person",
  "PlanDefinition",
  "Population",
  "Practitioner",
  "PractitionerRole",
  "Procedure",
  "ProdCharacteristic",
  "ProductShelfLife",
  "Provenance",
  "Quantity",
  "Questionnaire",
  "QuestionnaireResponse",
  "Range",
  "Ratio",
  "Reference",
  "RelatedArtifact",
  "RelatedPerson",
  "RequestGroup",
  "ResearchDefinition",
  "ResearchElementDefinition",
  "ResearchStudy",
  "ResearchSubject",
  "Resource",
  "RiskAssessment",
  "RiskEvidenceSynthesis",
  "SampledData",
  "Schedule",
  "SearchParameter",
  "ServiceRequest",
  "Signature",
  "SimpleQuantity",
  "Slot",
  "Specimen",
  "SpecimenDefinition",
  "StructureDefinition",
  "StructureMap",
  "Subscription",
  "Substance",
  "SubstanceAmount",
  "SubstanceNucleicAcid",
  "SubstancePolymer",
  "SubstanceProtein",
  "SubstanceReferenceInformation",
  "SubstanceSourceMaterial",
  "SubstanceSpecification",
  "SupplyDelivery",
  "SupplyRequest",
  "Task",
  "TerminologyCapabilities",
  "TestReport",
  "TestScript",
  "Timing",
  "TriggerDefinition",
  "Type",
  "UsageContext",
  "ValueSet",
  "VerificationResult",
  "VisionPrescription",
  "base64Binary",
  "boolean",
  "canonical",
  "code",
  "date",
  "dateTime",
  "decimal",
  "id",
  "instant",
  "integer",
  "markdown",
  "oid",
  "positiveInt",
  "string",
  "time",
  "unsignedInt",
  "uri",
  "url",
  "uuid",
  "xhtml",
] as const;
export type FhirAllTypes = (typeof fhirAllTypesCodes)[number];
export const fhirAllTypesSchema: z.ZodEnum<{
  readonly [K in FhirAllTypes]: K;
}> = /* @__PURE__ */ z.enum(fhirAllTypesCodes);

/** FHIRDefinedType: http://hl7.org/fhir/ValueSet/defined-types */
export const fhirDefinedTypeCodes = [
  "Account",
  "ActivityDefinition",
  "Address",
  "AdverseEvent",
  "Age",
  "AllergyIntolerance",
  "Annotation",
  "Appointment",
  "AppointmentResponse",
  "Attachment",
  "AuditEvent",
  "BackboneElement",
  "Basic",
  "Binary",
  "BiologicallyDerivedProduct",
  "BodyStructure",
  "Bundle",
  "CapabilityStatement",
  "CarePlan",
  "CareTeam",
  "CatalogEntry",
  "ChargeItem",
  "ChargeItemDefinition",
  "Claim",
  "ClaimResponse",
  "ClinicalImpression",
  "CodeSystem",
  "CodeableConcept",
  "Coding",
  "Communication",
  "CommunicationRequest",
  "CompartmentDefinition",
  "Composition",
  "ConceptMap",
  "Condition",
  "Consent",
  "ContactDetail",
  "ContactPoint",
  "Contract",
  "Contributor",
  "Count",
  "Coverage",
  "CoverageEligibilityRequest",
  "CoverageEligibilityResponse",
  "DataRequirement",
  "DetectedIssue",
  "Device",
  "DeviceDefinition",
  "DeviceMetric",
  "DeviceRequest",
  "DeviceUseStatement",
  "DiagnosticReport",
  "Distance",
  "DocumentManifest",
  "DocumentReference",
  "DomainResource",
  "Dosage",
  "Duration",
  "EffectEvidenceSynthesis",
  "Element",
  "ElementDefinition",
  "Encounter",
  "Endpoint",
  "EnrollmentRequest",
  "EnrollmentResponse",
  "EpisodeOfCare",
  "EventDefinition",
  "Evidence",
  "EvidenceVariable",
  "ExampleScenario",
  "ExplanationOfBenefit",
  "Expression",
  "Extension",
  "FamilyMemberHistory",
  "Flag",
  "Goal",
  "GraphDefinition",
  "Group",
  "GuidanceResponse",
  "HealthcareService",
  "HumanName",
  "Identifier",
  "ImagingStudy",
  "Immunization",
  "ImmunizationEvaluation",
  "ImmunizationRecommendation",
  "ImplementationGuide",
  "InsurancePlan",
  "Invoice",
  "Library",
  "Linkage",
  "List",
  "Location",
  "MarketingStatus",
  "Measure",
  "MeasureReport",
  "Media",
  "Medication",
  "MedicationAdministration",
  "MedicationDispense",
  "MedicationKnowledge",
  "MedicationRequest",
  "MedicationStatement",
  "MedicinalProduct",
  "MedicinalProductAuthorization",
  "MedicinalProductContraindication",
  "MedicinalProductIndication",
  "MedicinalProductIngredient",
  "MedicinalProductInteraction",
  "MedicinalProductManufactured",
  "MedicinalProductPackaged",
  "MedicinalProductPharmaceutical",
  "MedicinalProductUndesirableEffect",
  "MessageDefinition",
  "MessageHeader",
  "Meta",
  "MolecularSequence",
  "Money",
  "MoneyQuantity",
  "NamingSystem",
  "Narrative",
  "NutritionOrder",
  "Observation",
  "ObservationDefinition",
  "OperationDefinition",
  "OperationOutcome",
  "Organization",
  "OrganizationAffiliation",
  "ParameterDefinition",
  "Parameters",
  "Patient",
  "PaymentNotice",
  "PaymentReconciliation",
  "Period",
  "Person",
  "PlanDefinition",
  "Population",
  "Practitioner",
  "PractitionerRole",
  "Procedure",
  "ProdCharacteristic",
  "ProductShelfLife",
  "Provenance",
  "Quantity",
  "Questionnaire",
  "QuestionnaireResponse",
  "Range",
  "Ratio",
  "Reference",
  "RelatedArtifact",
  "RelatedPerson",
  "RequestGroup",
  "ResearchDefinition",
  "ResearchElementDefinition",
  "ResearchStudy",
  "ResearchSubject",
  "Resource",
  "RiskAssessment",
  "RiskEvidenceSynthesis",
  "SampledData",
  "Schedule",
  "SearchParameter",
  "ServiceRequest",
  "Signature",
  "SimpleQuantity",
  "Slot",
  "Specimen",
  "SpecimenDefinition",
  "StructureDefinition",
  "StructureMap",
  "Subscription",
  "Substance",
  "SubstanceAmount",
  "SubstanceNucleicAcid",
  "SubstancePolymer",
  "SubstanceProtein",
  "SubstanceReferenceInformation",
  "SubstanceSourceMaterial",
  "SubstanceSpecification",
  "SupplyDelivery",
  "SupplyRequest",
  "Task",
  "TerminologyCapabilities",
  "TestReport",
  "TestScript",
  "Timing",
  "TriggerDefinition",
  "UsageContext",
  "ValueSet",
  "VerificationResult",
  "VisionPrescription",
  "base64Binary",
  "boolean",
  "canonical",
  "code",
  "date",
  "dateTime",
  "decimal",
  "id",
  "instant",
  "integer",
  "markdown",
  "oid",
  "positiveInt",
  "string",
  "time",
  "unsignedInt",
  "uri",
  "url",
  "uuid",
  "xhtml",
] as const;
export type FhirDefinedType = (typeof fhirDefinedTypeCodes)[number];
export const fhirDefinedTypeSchema: z.ZodEnum<{
  readonly [K in FhirDefinedType]: K;
}> = /* @__PURE__ */ z.enum(fhirDefinedTypeCodes);

/** FHIRDeviceStatus: http://hl7.org/fhir/ValueSet/device-status */
export const fhirDeviceStatusCodes = [
  "active",
  "entered-in-error",
  "inactive",
  "unknown",
] as const;
export type FhirDeviceStatus = (typeof fhirDeviceStatusCodes)[number];
export const fhirDeviceStatusSchema: z.ZodEnum<{
  readonly [K in FhirDeviceStatus]: K;
}> = /* @__PURE__ */ z.enum(fhirDeviceStatusCodes);

/** ResourceType: http://hl7.org/fhir/ValueSet/resource-types */
export const fhirResourceTypeCodes = [
  "Account",
  "ActivityDefinition",
  "AdverseEvent",
  "AllergyIntolerance",
  "Appointment",
  "AppointmentResponse",
  "AuditEvent",
  "Basic",
  "Binary",
  "BiologicallyDerivedProduct",
  "BodyStructure",
  "Bundle",
  "CapabilityStatement",
  "CarePlan",
  "CareTeam",
  "CatalogEntry",
  "ChargeItem",
  "ChargeItemDefinition",
  "Claim",
  "ClaimResponse",
  "ClinicalImpression",
  "CodeSystem",
  "Communication",
  "CommunicationRequest",
  "CompartmentDefinition",
  "Composition",
  "ConceptMap",
  "Condition",
  "Consent",
  "Contract",
  "Coverage",
  "CoverageEligibilityRequest",
  "CoverageEligibilityResponse",
  "DetectedIssue",
  "Device",
  "DeviceDefinition",
  "DeviceMetric",
  "DeviceRequest",
  "DeviceUseStatement",
  "DiagnosticReport",
  "DocumentManifest",
  "DocumentReference",
  "DomainResource",
  "EffectEvidenceSynthesis",
  "Encounter",
  "Endpoint",
  "EnrollmentRequest",
  "EnrollmentResponse",
  "EpisodeOfCare",
  "EventDefinition",
  "Evidence",
  "EvidenceVariable",
  "ExampleScenario",
  "ExplanationOfBenefit",
  "FamilyMemberHistory",
  "Flag",
  "Goal",
  "GraphDefinition",
  "Group",
  "GuidanceResponse",
  "HealthcareService",
  "ImagingStudy",
  "Immunization",
  "ImmunizationEvaluation",
  "ImmunizationRecommendation",
  "ImplementationGuide",
  "InsurancePlan",
  "Invoice",
  "Library",
  "Linkage",
  "List",
  "Location",
  "Measure",
  "MeasureReport",
  "Media",
  "Medication",
  "MedicationAdministration",
  "MedicationDispense",
  "MedicationKnowledge",
  "MedicationRequest",
  "MedicationStatement",
  "MedicinalProduct",
  "MedicinalProductAuthorization",
  "MedicinalProductContraindication",
  "MedicinalProductIndication",
  "MedicinalProductIngredient",
  "MedicinalProductInteraction",
  "MedicinalProductManufactured",
  "MedicinalProductPackaged",
  "MedicinalProductPharmaceutical",
  "MedicinalProductUndesirableEffect",
  "MessageDefinition",
  "MessageHeader",
  "MolecularSequence",
  "NamingSystem",
  "NutritionOrder",
  "Observation",
  "ObservationDefinition",
  "OperationDefinition",
  "OperationOutcome",
  "Organization",
  "OrganizationAffiliation",
  "Parameters",
  "Patient",
  "PaymentNotice",
  "PaymentReconciliation",
  "Person",
  "PlanDefinition",
  "Practitioner",
  "PractitionerRole",
  "Procedure",
  "Provenance",
  "Questionnaire",
  "QuestionnaireResponse",
  "RelatedPerson",
  "RequestGroup",
  "ResearchDefinition",
  "ResearchElementDefinition",
  "ResearchStudy",
  "ResearchSubject",
  "Resource",
  "RiskAssessment",
  "RiskEvidenceSynthesis",
  "Schedule",
  "SearchParameter",
  "ServiceRequest",
  "Slot",
  "Specimen",
  "SpecimenDefinition",
  "StructureDefinition",
  "StructureMap",
  "Subscription",
  "Substance",
  "SubstanceNucleicAcid",
  "SubstancePolymer",
  "SubstanceProtein",
  "SubstanceReferenceInformation",
  "SubstanceSourceMaterial",
  "SubstanceSpecification",
  "SupplyDelivery",
  "SupplyRequest",
  "Task",
  "TerminologyCapabilities",
  "TestReport",
  "TestScript",
  "ValueSet",
  "VerificationResult",
  "VisionPrescription",
] as const;
export type FhirResourceType = (typeof fhirResourceTypeCodes)[number];
export const fhirResourceTypeSchema: z.ZodEnum<{
  readonly [K in FhirResourceType]: K;
}> = /* @__PURE__ */ z.enum(fhirResourceTypeCodes);

/** FHIRSubstanceStatus: http://hl7.org/fhir/ValueSet/substance-status */
export const fhirSubstanceStatusCodes = [
  "active",
  "entered-in-error",
  "inactive",
] as const;
export type FhirSubstanceStatus = (typeof fhirSubstanceStatusCodes)[number];
export const fhirSubstanceStatusSchema: z.ZodEnum<{
  readonly [K in FhirSubstanceStatus]: K;
}> = /* @__PURE__ */ z.enum(fhirSubstanceStatusCodes);

/** FHIRVersion: http://hl7.org/fhir/ValueSet/FHIR-version */
export const fhirVersionCodes = [
  "0.0.80",
  "0.0.81",
  "0.0.82",
  "0.01",
  "0.05",
  "0.06",
  "0.11",
  "0.4.0",
  "0.5.0",
  "1.0.0",
  "1.0.1",
  "1.0.2",
  "1.1.0",
  "1.4.0",
  "1.6.0",
  "1.8.0",
  "3.0.0",
  "3.0.1",
  "3.3.0",
  "3.5.0",
  "4.0.0",
  "4.0.1",
] as const;
export type FhirVersion = (typeof fhirVersionCodes)[number];
export const fhirVersionSchema: z.ZodEnum<{ readonly [K in FhirVersion]: K }> =
  /* @__PURE__ */ z.enum(fhirVersionCodes);

/** FilterOperator: http://hl7.org/fhir/ValueSet/filter-operator */
export const filterOperatorCodes = [
  "=",
  "descendent-of",
  "exists",
  "generalizes",
  "in",
  "is-a",
  "is-not-a",
  "not-in",
  "regex",
] as const;
export type FilterOperator = (typeof filterOperatorCodes)[number];
export const filterOperatorSchema: z.ZodEnum<{
  readonly [K in FilterOperator]: K;
}> = /* @__PURE__ */ z.enum(filterOperatorCodes);

/** Financial Resource Status Codes: http://hl7.org/fhir/ValueSet/fm-status */
export const financialResourceStatusCodes = [
  "active",
  "cancelled",
  "draft",
  "entered-in-error",
] as const;
export type FinancialResourceStatus =
  (typeof financialResourceStatusCodes)[number];
export const financialResourceStatusSchema: z.ZodEnum<{
  readonly [K in FinancialResourceStatus]: K;
}> = /* @__PURE__ */ z.enum(financialResourceStatusCodes);

/** FlagStatus: http://hl7.org/fhir/ValueSet/flag-status */
export const flagStatusCodes = [
  "active",
  "entered-in-error",
  "inactive",
] as const;
export type FlagStatus = (typeof flagStatusCodes)[number];
export const flagStatusSchema: z.ZodEnum<{ readonly [K in FlagStatus]: K }> =
  /* @__PURE__ */ z.enum(flagStatusCodes);

/** GoalLifecycleStatus: http://hl7.org/fhir/ValueSet/goal-status */
export const goalLifecycleStatusCodes = [
  "accepted",
  "active",
  "cancelled",
  "completed",
  "entered-in-error",
  "on-hold",
  "planned",
  "proposed",
  "rejected",
] as const;
export type GoalLifecycleStatus = (typeof goalLifecycleStatusCodes)[number];
export const goalLifecycleStatusSchema: z.ZodEnum<{
  readonly [K in GoalLifecycleStatus]: K;
}> = /* @__PURE__ */ z.enum(goalLifecycleStatusCodes);

/** GraphCompartmentRule: http://hl7.org/fhir/ValueSet/graph-compartment-rule */
export const graphCompartmentRuleCodes = [
  "custom",
  "different",
  "identical",
  "matching",
] as const;
export type GraphCompartmentRule = (typeof graphCompartmentRuleCodes)[number];
export const graphCompartmentRuleSchema: z.ZodEnum<{
  readonly [K in GraphCompartmentRule]: K;
}> = /* @__PURE__ */ z.enum(graphCompartmentRuleCodes);

/** GraphCompartmentUse: http://hl7.org/fhir/ValueSet/graph-compartment-use */
export const graphCompartmentUseCodes = ["condition", "requirement"] as const;
export type GraphCompartmentUse = (typeof graphCompartmentUseCodes)[number];
export const graphCompartmentUseSchema: z.ZodEnum<{
  readonly [K in GraphCompartmentUse]: K;
}> = /* @__PURE__ */ z.enum(graphCompartmentUseCodes);

/** GroupMeasure: http://hl7.org/fhir/ValueSet/group-measure */
export const groupMeasureCodes = [
  "mean",
  "mean-of-mean",
  "mean-of-median",
  "median",
  "median-of-mean",
  "median-of-median",
] as const;
export type GroupMeasure = (typeof groupMeasureCodes)[number];
export const groupMeasureSchema: z.ZodEnum<{
  readonly [K in GroupMeasure]: K;
}> = /* @__PURE__ */ z.enum(groupMeasureCodes);

/** GroupType: http://hl7.org/fhir/ValueSet/group-type */
export const groupTypeCodes = [
  "animal",
  "device",
  "medication",
  "person",
  "practitioner",
  "substance",
] as const;
export type GroupType = (typeof groupTypeCodes)[number];
export const groupTypeSchema: z.ZodEnum<{ readonly [K in GroupType]: K }> =
  /* @__PURE__ */ z.enum(groupTypeCodes);

/** GuidanceResponseStatus: http://hl7.org/fhir/ValueSet/guidance-response-status */
export const guidanceResponseStatusCodes = [
  "data-requested",
  "data-required",
  "entered-in-error",
  "failure",
  "in-progress",
  "success",
] as const;
export type GuidanceResponseStatus =
  (typeof guidanceResponseStatusCodes)[number];
export const guidanceResponseStatusSchema: z.ZodEnum<{
  readonly [K in GuidanceResponseStatus]: K;
}> = /* @__PURE__ */ z.enum(guidanceResponseStatusCodes);

/** GuidePageGeneration: http://hl7.org/fhir/ValueSet/guide-page-generation */
export const guidePageGenerationCodes = [
  "generated",
  "html",
  "markdown",
  "xml",
] as const;
export type GuidePageGeneration = (typeof guidePageGenerationCodes)[number];
export const guidePageGenerationSchema: z.ZodEnum<{
  readonly [K in GuidePageGeneration]: K;
}> = /* @__PURE__ */ z.enum(guidePageGenerationCodes);

/** GuideParameterCode: http://hl7.org/fhir/ValueSet/guide-parameter-code */
export const guideParameterCodes = [
  "apply",
  "expansion-parameter",
  "generate-json",
  "generate-turtle",
  "generate-xml",
  "html-template",
  "path-pages",
  "path-resource",
  "path-tx-cache",
  "rule-broken-links",
] as const;
export type GuideParameter = (typeof guideParameterCodes)[number];
export const guideParameterSchema: z.ZodEnum<{
  readonly [K in GuideParameter]: K;
}> = /* @__PURE__ */ z.enum(guideParameterCodes);

/** HTTPVerb: http://hl7.org/fhir/ValueSet/http-verb */
export const httpVerbCodes = [
  "DELETE",
  "GET",
  "HEAD",
  "PATCH",
  "POST",
  "PUT",
] as const;
export type HttpVerb = (typeof httpVerbCodes)[number];
export const httpVerbSchema: z.ZodEnum<{ readonly [K in HttpVerb]: K }> =
  /* @__PURE__ */ z.enum(httpVerbCodes);

/** IdentifierUse: http://hl7.org/fhir/ValueSet/identifier-use */
export const identifierUseCodes = [
  "official",
  "old",
  "secondary",
  "temp",
  "usual",
] as const;
export type IdentifierUse = (typeof identifierUseCodes)[number];
export const identifierUseSchema: z.ZodEnum<{
  readonly [K in IdentifierUse]: K;
}> = /* @__PURE__ */ z.enum(identifierUseCodes);

/** IdentityAssuranceLevel: http://hl7.org/fhir/ValueSet/identity-assuranceLevel */
export const identityAssuranceLevelCodes = [
  "level1",
  "level2",
  "level3",
  "level4",
] as const;
export type IdentityAssuranceLevel =
  (typeof identityAssuranceLevelCodes)[number];
export const identityAssuranceLevelSchema: z.ZodEnum<{
  readonly [K in IdentityAssuranceLevel]: K;
}> = /* @__PURE__ */ z.enum(identityAssuranceLevelCodes);

/** ImagingStudyStatus: http://hl7.org/fhir/ValueSet/imagingstudy-status */
export const imagingStudyStatusCodes = [
  "available",
  "cancelled",
  "entered-in-error",
  "registered",
  "unknown",
] as const;
export type ImagingStudyStatus = (typeof imagingStudyStatusCodes)[number];
export const imagingStudyStatusSchema: z.ZodEnum<{
  readonly [K in ImagingStudyStatus]: K;
}> = /* @__PURE__ */ z.enum(imagingStudyStatusCodes);

/** Immunization Evaluation Status Codes: http://hl7.org/fhir/ValueSet/immunization-evaluation-status */
export const immunizationEvaluationStatusCodes = [
  "completed",
  "entered-in-error",
] as const;
export type ImmunizationEvaluationStatus =
  (typeof immunizationEvaluationStatusCodes)[number];
export const immunizationEvaluationStatusSchema: z.ZodEnum<{
  readonly [K in ImmunizationEvaluationStatus]: K;
}> = /* @__PURE__ */ z.enum(immunizationEvaluationStatusCodes);

/** Immunization Status Codes: http://hl7.org/fhir/ValueSet/immunization-status */
export const immunizationStatusCodes = [
  "completed",
  "entered-in-error",
  "not-done",
] as const;
export type ImmunizationStatus = (typeof immunizationStatusCodes)[number];
export const immunizationStatusSchema: z.ZodEnum<{
  readonly [K in ImmunizationStatus]: K;
}> = /* @__PURE__ */ z.enum(immunizationStatusCodes);

/** InvoicePriceComponentType: http://hl7.org/fhir/ValueSet/invoice-priceComponentType */
export const invoicePriceComponentTypeCodes = [
  "base",
  "deduction",
  "discount",
  "informational",
  "surcharge",
  "tax",
] as const;
export type InvoicePriceComponentType =
  (typeof invoicePriceComponentTypeCodes)[number];
export const invoicePriceComponentTypeSchema: z.ZodEnum<{
  readonly [K in InvoicePriceComponentType]: K;
}> = /* @__PURE__ */ z.enum(invoicePriceComponentTypeCodes);

/** InvoiceStatus: http://hl7.org/fhir/ValueSet/invoice-status */
export const invoiceStatusCodes = [
  "balanced",
  "cancelled",
  "draft",
  "entered-in-error",
  "issued",
] as const;
export type InvoiceStatus = (typeof invoiceStatusCodes)[number];
export const invoiceStatusSchema: z.ZodEnum<{
  readonly [K in InvoiceStatus]: K;
}> = /* @__PURE__ */ z.enum(invoiceStatusCodes);

/** IssueSeverity: http://hl7.org/fhir/ValueSet/issue-severity */
export const issueSeverityCodes = [
  "error",
  "fatal",
  "information",
  "warning",
] as const;
export type IssueSeverity = (typeof issueSeverityCodes)[number];
export const issueSeveritySchema: z.ZodEnum<{
  readonly [K in IssueSeverity]: K;
}> = /* @__PURE__ */ z.enum(issueSeverityCodes);

/** IssueType: http://hl7.org/fhir/ValueSet/issue-type */
export const issueTypeCodes = [
  "business-rule",
  "code-invalid",
  "conflict",
  "deleted",
  "duplicate",
  "exception",
  "expired",
  "extension",
  "forbidden",
  "incomplete",
  "informational",
  "invalid",
  "invariant",
  "lock-error",
  "login",
  "multiple-matches",
  "no-store",
  "not-found",
  "not-supported",
  "processing",
  "required",
  "security",
  "structure",
  "suppressed",
  "throttled",
  "timeout",
  "too-costly",
  "too-long",
  "transient",
  "unknown",
  "value",
] as const;
export type IssueType = (typeof issueTypeCodes)[number];
export const issueTypeSchema: z.ZodEnum<{ readonly [K in IssueType]: K }> =
  /* @__PURE__ */ z.enum(issueTypeCodes);

/** LinkageType: http://hl7.org/fhir/ValueSet/linkage-type */
export const linkageTypeCodes = ["alternate", "historical", "source"] as const;
export type LinkageType = (typeof linkageTypeCodes)[number];
export const linkageTypeSchema: z.ZodEnum<{ readonly [K in LinkageType]: K }> =
  /* @__PURE__ */ z.enum(linkageTypeCodes);

/** LinkType: http://hl7.org/fhir/ValueSet/link-type */
export const linkTypeCodes = [
  "refer",
  "replaced-by",
  "replaces",
  "seealso",
] as const;
export type LinkType = (typeof linkTypeCodes)[number];
export const linkTypeSchema: z.ZodEnum<{ readonly [K in LinkType]: K }> =
  /* @__PURE__ */ z.enum(linkTypeCodes);

/** ListMode: http://hl7.org/fhir/ValueSet/list-mode */
export const listModeCodes = ["changes", "snapshot", "working"] as const;
export type ListMode = (typeof listModeCodes)[number];
export const listModeSchema: z.ZodEnum<{ readonly [K in ListMode]: K }> =
  /* @__PURE__ */ z.enum(listModeCodes);

/** ListStatus: http://hl7.org/fhir/ValueSet/list-status */
export const listStatusCodes = [
  "current",
  "entered-in-error",
  "retired",
] as const;
export type ListStatus = (typeof listStatusCodes)[number];
export const listStatusSchema: z.ZodEnum<{ readonly [K in ListStatus]: K }> =
  /* @__PURE__ */ z.enum(listStatusCodes);

/** LocationMode: http://hl7.org/fhir/ValueSet/location-mode */
export const locationModeCodes = ["instance", "kind"] as const;
export type LocationMode = (typeof locationModeCodes)[number];
export const locationModeSchema: z.ZodEnum<{
  readonly [K in LocationMode]: K;
}> = /* @__PURE__ */ z.enum(locationModeCodes);

/** LocationStatus: http://hl7.org/fhir/ValueSet/location-status */
export const locationStatusCodes = ["active", "inactive", "suspended"] as const;
export type LocationStatus = (typeof locationStatusCodes)[number];
export const locationStatusSchema: z.ZodEnum<{
  readonly [K in LocationStatus]: K;
}> = /* @__PURE__ */ z.enum(locationStatusCodes);

/** MeasureReportStatus: http://hl7.org/fhir/ValueSet/measure-report-status */
export const measureReportStatusCodes = [
  "complete",
  "error",
  "pending",
] as const;
export type MeasureReportStatus = (typeof measureReportStatusCodes)[number];
export const measureReportStatusSchema: z.ZodEnum<{
  readonly [K in MeasureReportStatus]: K;
}> = /* @__PURE__ */ z.enum(measureReportStatusCodes);

/** MeasureReportType: http://hl7.org/fhir/ValueSet/measure-report-type */
export const measureReportTypeCodes = [
  "data-collection",
  "individual",
  "subject-list",
  "summary",
] as const;
export type MeasureReportType = (typeof measureReportTypeCodes)[number];
export const measureReportTypeSchema: z.ZodEnum<{
  readonly [K in MeasureReportType]: K;
}> = /* @__PURE__ */ z.enum(measureReportTypeCodes);

/** Medication administration status codes: http://hl7.org/fhir/ValueSet/medication-admin-status */
export const medicationAdministrationStatusCodes = [
  "completed",
  "entered-in-error",
  "in-progress",
  "not-done",
  "on-hold",
  "stopped",
  "unknown",
] as const;
export type MedicationAdministrationStatus =
  (typeof medicationAdministrationStatusCodes)[number];
export const medicationAdministrationStatusSchema: z.ZodEnum<{
  readonly [K in MedicationAdministrationStatus]: K;
}> = /* @__PURE__ */ z.enum(medicationAdministrationStatusCodes);

/** Medication dispense status codes: http://hl7.org/fhir/ValueSet/medicationdispense-status */
export const medicationDispenseStatusCodes = [
  "cancelled",
  "completed",
  "declined",
  "entered-in-error",
  "in-progress",
  "on-hold",
  "preparation",
  "stopped",
  "unknown",
] as const;
export type MedicationDispenseStatus =
  (typeof medicationDispenseStatusCodes)[number];
export const medicationDispenseStatusSchema: z.ZodEnum<{
  readonly [K in MedicationDispenseStatus]: K;
}> = /* @__PURE__ */ z.enum(medicationDispenseStatusCodes);

/** Medication knowledge status codes: http://hl7.org/fhir/ValueSet/medicationknowledge-status */
export const medicationKnowledgeStatusCodes = [
  "active",
  "entered-in-error",
  "inactive",
] as const;
export type MedicationKnowledgeStatus =
  (typeof medicationKnowledgeStatusCodes)[number];
export const medicationKnowledgeStatusSchema: z.ZodEnum<{
  readonly [K in MedicationKnowledgeStatus]: K;
}> = /* @__PURE__ */ z.enum(medicationKnowledgeStatusCodes);

/** Medication request intent: http://hl7.org/fhir/ValueSet/medicationrequest-intent */
export const medicationRequestIntentCodes = [
  "filler-order",
  "instance-order",
  "option",
  "order",
  "original-order",
  "plan",
  "proposal",
  "reflex-order",
] as const;
export type MedicationRequestIntent =
  (typeof medicationRequestIntentCodes)[number];
export const medicationRequestIntentSchema: z.ZodEnum<{
  readonly [K in MedicationRequestIntent]: K;
}> = /* @__PURE__ */ z.enum(medicationRequestIntentCodes);

/** Medicationrequest status: http://hl7.org/fhir/ValueSet/medicationrequest-status */
export const medicationRequestStatusCodes = [
  "active",
  "cancelled",
  "completed",
  "draft",
  "entered-in-error",
  "on-hold",
  "stopped",
  "unknown",
] as const;
export type MedicationRequestStatus =
  (typeof medicationRequestStatusCodes)[number];
export const medicationRequestStatusSchema: z.ZodEnum<{
  readonly [K in MedicationRequestStatus]: K;
}> = /* @__PURE__ */ z.enum(medicationRequestStatusCodes);

/** Medication status codes: http://hl7.org/fhir/ValueSet/medication-statement-status */
export const medicationStatementStatusCodes = [
  "active",
  "completed",
  "entered-in-error",
  "intended",
  "not-taken",
  "on-hold",
  "stopped",
  "unknown",
] as const;
export type MedicationStatementStatus =
  (typeof medicationStatementStatusCodes)[number];
export const medicationStatementStatusSchema: z.ZodEnum<{
  readonly [K in MedicationStatementStatus]: K;
}> = /* @__PURE__ */ z.enum(medicationStatementStatusCodes);

/** Medication status codes: http://hl7.org/fhir/ValueSet/medication-status */
export const medicationStatusCodes = [
  "active",
  "entered-in-error",
  "inactive",
] as const;
export type MedicationStatus = (typeof medicationStatusCodes)[number];
export const medicationStatusSchema: z.ZodEnum<{
  readonly [K in MedicationStatus]: K;
}> = /* @__PURE__ */ z.enum(medicationStatusCodes);

/** messageheader-response-request: http://hl7.org/fhir/ValueSet/messageheader-response-request */
export const messageheaderResponseRequestCodes = [
  "always",
  "never",
  "on-error",
  "on-success",
] as const;
export type MessageheaderResponseRequest =
  (typeof messageheaderResponseRequestCodes)[number];
export const messageheaderResponseRequestSchema: z.ZodEnum<{
  readonly [K in MessageheaderResponseRequest]: K;
}> = /* @__PURE__ */ z.enum(messageheaderResponseRequestCodes);

/** MessageSignificanceCategory: http://hl7.org/fhir/ValueSet/message-significance-category */
export const messageSignificanceCategoryCodes = [
  "consequence",
  "currency",
  "notification",
] as const;
export type MessageSignificanceCategory =
  (typeof messageSignificanceCategoryCodes)[number];
export const messageSignificanceCategorySchema: z.ZodEnum<{
  readonly [K in MessageSignificanceCategory]: K;
}> = /* @__PURE__ */ z.enum(messageSignificanceCategoryCodes);

/** sequenceType: http://hl7.org/fhir/ValueSet/sequence-type */
export const molecularSequenceTypeCodes = ["aa", "dna", "rna"] as const;
export type MolecularSequenceType = (typeof molecularSequenceTypeCodes)[number];
export const molecularSequenceTypeSchema: z.ZodEnum<{
  readonly [K in MolecularSequenceType]: K;
}> = /* @__PURE__ */ z.enum(molecularSequenceTypeCodes);

/** NameUse: http://hl7.org/fhir/ValueSet/name-use */
export const nameUseCodes = [
  "anonymous",
  "maiden",
  "nickname",
  "official",
  "old",
  "temp",
  "usual",
] as const;
export type NameUse = (typeof nameUseCodes)[number];
export const nameUseSchema: z.ZodEnum<{ readonly [K in NameUse]: K }> =
  /* @__PURE__ */ z.enum(nameUseCodes);

/** NamingSystemIdentifierType: http://hl7.org/fhir/ValueSet/namingsystem-identifier-type */
export const namingSystemIdentifierTypeCodes = [
  "oid",
  "other",
  "uri",
  "uuid",
] as const;
export type NamingSystemIdentifierType =
  (typeof namingSystemIdentifierTypeCodes)[number];
export const namingSystemIdentifierTypeSchema: z.ZodEnum<{
  readonly [K in NamingSystemIdentifierType]: K;
}> = /* @__PURE__ */ z.enum(namingSystemIdentifierTypeCodes);

/** NamingSystemType: http://hl7.org/fhir/ValueSet/namingsystem-type */
export const namingSystemTypeCodes = [
  "codesystem",
  "identifier",
  "root",
] as const;
export type NamingSystemType = (typeof namingSystemTypeCodes)[number];
export const namingSystemTypeSchema: z.ZodEnum<{
  readonly [K in NamingSystemType]: K;
}> = /* @__PURE__ */ z.enum(namingSystemTypeCodes);

/** NarrativeStatus: http://hl7.org/fhir/ValueSet/narrative-status */
export const narrativeStatusCodes = [
  "additional",
  "empty",
  "extensions",
  "generated",
] as const;
export type NarrativeStatus = (typeof narrativeStatusCodes)[number];
export const narrativeStatusSchema: z.ZodEnum<{
  readonly [K in NarrativeStatus]: K;
}> = /* @__PURE__ */ z.enum(narrativeStatusCodes);

/** NoteType: http://hl7.org/fhir/ValueSet/note-type */
export const noteTypeCodes = ["display", "print", "printoper"] as const;
export type NoteType = (typeof noteTypeCodes)[number];
export const noteTypeSchema: z.ZodEnum<{ readonly [K in NoteType]: K }> =
  /* @__PURE__ */ z.enum(noteTypeCodes);

/** ObservationDataType: http://hl7.org/fhir/ValueSet/permitted-data-type */
export const observationDataTypeCodes = [
  "CodeableConcept",
  "Period",
  "Quantity",
  "Range",
  "Ratio",
  "SampledData",
  "boolean",
  "dateTime",
  "integer",
  "string",
  "time",
] as const;
export type ObservationDataType = (typeof observationDataTypeCodes)[number];
export const observationDataTypeSchema: z.ZodEnum<{
  readonly [K in ObservationDataType]: K;
}> = /* @__PURE__ */ z.enum(observationDataTypeCodes);

/** ObservationRangeCategory: http://hl7.org/fhir/ValueSet/observation-range-category */
export const observationRangeCategoryCodes = [
  "absolute",
  "critical",
  "reference",
] as const;
export type ObservationRangeCategory =
  (typeof observationRangeCategoryCodes)[number];
export const observationRangeCategorySchema: z.ZodEnum<{
  readonly [K in ObservationRangeCategory]: K;
}> = /* @__PURE__ */ z.enum(observationRangeCategoryCodes);

/** ObservationStatus: http://hl7.org/fhir/ValueSet/observation-status */
export const observationStatusCodes = [
  "amended",
  "cancelled",
  "corrected",
  "entered-in-error",
  "final",
  "preliminary",
  "registered",
  "unknown",
] as const;
export type ObservationStatus = (typeof observationStatusCodes)[number];
export const observationStatusSchema: z.ZodEnum<{
  readonly [K in ObservationStatus]: K;
}> = /* @__PURE__ */ z.enum(observationStatusCodes);

/** OperationKind: http://hl7.org/fhir/ValueSet/operation-kind */
export const operationKindCodes = ["operation", "query"] as const;
export type OperationKind = (typeof operationKindCodes)[number];
export const operationKindSchema: z.ZodEnum<{
  readonly [K in OperationKind]: K;
}> = /* @__PURE__ */ z.enum(operationKindCodes);

/** OperationParameterUse: http://hl7.org/fhir/ValueSet/operation-parameter-use */
export const operationParameterUseCodes = ["in", "out"] as const;
export type OperationParameterUse = (typeof operationParameterUseCodes)[number];
export const operationParameterUseSchema: z.ZodEnum<{
  readonly [K in OperationParameterUse]: K;
}> = /* @__PURE__ */ z.enum(operationParameterUseCodes);

/** orientationType: http://hl7.org/fhir/ValueSet/orientation-type */
export const orientationTypeCodes = ["antisense", "sense"] as const;
export type OrientationType = (typeof orientationTypeCodes)[number];
export const orientationTypeSchema: z.ZodEnum<{
  readonly [K in OrientationType]: K;
}> = /* @__PURE__ */ z.enum(orientationTypeCodes);

/** ParticipantRequired: http://hl7.org/fhir/ValueSet/participantrequired */
export const participantRequiredCodes = [
  "information-only",
  "optional",
  "required",
] as const;
export type ParticipantRequired = (typeof participantRequiredCodes)[number];
export const participantRequiredSchema: z.ZodEnum<{
  readonly [K in ParticipantRequired]: K;
}> = /* @__PURE__ */ z.enum(participantRequiredCodes);

/** ParticipationStatus: http://hl7.org/fhir/ValueSet/participationstatus */
export const participationStatusCodes = [
  "accepted",
  "declined",
  "needs-action",
  "tentative",
] as const;
export type ParticipationStatus = (typeof participationStatusCodes)[number];
export const participationStatusSchema: z.ZodEnum<{
  readonly [K in ParticipationStatus]: K;
}> = /* @__PURE__ */ z.enum(participationStatusCodes);

/** PropertyRepresentation: http://hl7.org/fhir/ValueSet/property-representation */
export const propertyRepresentationCodes = [
  "cdaText",
  "typeAttr",
  "xhtml",
  "xmlAttr",
  "xmlText",
] as const;
export type PropertyRepresentation =
  (typeof propertyRepresentationCodes)[number];
export const propertyRepresentationSchema: z.ZodEnum<{
  readonly [K in PropertyRepresentation]: K;
}> = /* @__PURE__ */ z.enum(propertyRepresentationCodes);

/** PropertyType: http://hl7.org/fhir/ValueSet/concept-property-type */
export const propertyTypeCodes = [
  "Coding",
  "boolean",
  "code",
  "dateTime",
  "decimal",
  "integer",
  "string",
] as const;
export type PropertyType = (typeof propertyTypeCodes)[number];
export const propertyTypeSchema: z.ZodEnum<{
  readonly [K in PropertyType]: K;
}> = /* @__PURE__ */ z.enum(propertyTypeCodes);

/** ProvenanceEntityRole: http://hl7.org/fhir/ValueSet/provenance-entity-role */
export const provenanceEntityRoleCodes = [
  "derivation",
  "quotation",
  "removal",
  "revision",
  "source",
] as const;
export type ProvenanceEntityRole = (typeof provenanceEntityRoleCodes)[number];
export const provenanceEntityRoleSchema: z.ZodEnum<{
  readonly [K in ProvenanceEntityRole]: K;
}> = /* @__PURE__ */ z.enum(provenanceEntityRoleCodes);

/** PublicationStatus: http://hl7.org/fhir/ValueSet/publication-status */
export const publicationStatusCodes = [
  "active",
  "draft",
  "retired",
  "unknown",
] as const;
export type PublicationStatus = (typeof publicationStatusCodes)[number];
export const publicationStatusSchema: z.ZodEnum<{
  readonly [K in PublicationStatus]: K;
}> = /* @__PURE__ */ z.enum(publicationStatusCodes);

/** qualityType: http://hl7.org/fhir/ValueSet/quality-type */
export const qualityTypeCodes = ["indel", "snp", "unknown"] as const;
export type QualityType = (typeof qualityTypeCodes)[number];
export const qualityTypeSchema: z.ZodEnum<{ readonly [K in QualityType]: K }> =
  /* @__PURE__ */ z.enum(qualityTypeCodes);

/** QuantityComparator: http://hl7.org/fhir/ValueSet/quantity-comparator */
export const quantityComparatorCodes = ["<", "<=", ">", ">="] as const;
export type QuantityComparator = (typeof quantityComparatorCodes)[number];
export const quantityComparatorSchema: z.ZodEnum<{
  readonly [K in QuantityComparator]: K;
}> = /* @__PURE__ */ z.enum(quantityComparatorCodes);

/** QuestionnaireItemOperator: http://hl7.org/fhir/ValueSet/questionnaire-enable-operator */
export const questionnaireItemOperatorCodes = [
  "!=",
  "<",
  "<=",
  "=",
  ">",
  ">=",
  "exists",
] as const;
export type QuestionnaireItemOperator =
  (typeof questionnaireItemOperatorCodes)[number];
export const questionnaireItemOperatorSchema: z.ZodEnum<{
  readonly [K in QuestionnaireItemOperator]: K;
}> = /* @__PURE__ */ z.enum(questionnaireItemOperatorCodes);

/** QuestionnaireItemType: http://hl7.org/fhir/ValueSet/item-type */
export const questionnaireItemTypeCodes = [
  "attachment",
  "boolean",
  "choice",
  "date",
  "dateTime",
  "decimal",
  "display",
  "group",
  "integer",
  "open-choice",
  "quantity",
  "reference",
  "string",
  "text",
  "time",
  "url",
] as const;
export type QuestionnaireItemType = (typeof questionnaireItemTypeCodes)[number];
export const questionnaireItemTypeSchema: z.ZodEnum<{
  readonly [K in QuestionnaireItemType]: K;
}> = /* @__PURE__ */ z.enum(questionnaireItemTypeCodes);

/** QuestionnaireResponseStatus: http://hl7.org/fhir/ValueSet/questionnaire-answers-status */
export const questionnaireResponseStatusCodes = [
  "amended",
  "completed",
  "entered-in-error",
  "in-progress",
  "stopped",
] as const;
export type QuestionnaireResponseStatus =
  (typeof questionnaireResponseStatusCodes)[number];
export const questionnaireResponseStatusSchema: z.ZodEnum<{
  readonly [K in QuestionnaireResponseStatus]: K;
}> = /* @__PURE__ */ z.enum(questionnaireResponseStatusCodes);

/** ReferenceHandlingPolicy: http://hl7.org/fhir/ValueSet/reference-handling-policy */
export const referenceHandlingPolicyCodes = [
  "enforced",
  "literal",
  "local",
  "logical",
  "resolves",
] as const;
export type ReferenceHandlingPolicy =
  (typeof referenceHandlingPolicyCodes)[number];
export const referenceHandlingPolicySchema: z.ZodEnum<{
  readonly [K in ReferenceHandlingPolicy]: K;
}> = /* @__PURE__ */ z.enum(referenceHandlingPolicyCodes);

/** ReferenceVersionRules: http://hl7.org/fhir/ValueSet/reference-version-rules */
export const referenceVersionRulesCodes = [
  "either",
  "independent",
  "specific",
] as const;
export type ReferenceVersionRules = (typeof referenceVersionRulesCodes)[number];
export const referenceVersionRulesSchema: z.ZodEnum<{
  readonly [K in ReferenceVersionRules]: K;
}> = /* @__PURE__ */ z.enum(referenceVersionRulesCodes);

/** RelatedArtifactType: http://hl7.org/fhir/ValueSet/related-artifact-type */
export const relatedArtifactTypeCodes = [
  "citation",
  "composed-of",
  "depends-on",
  "derived-from",
  "documentation",
  "justification",
  "predecessor",
  "successor",
] as const;
export type RelatedArtifactType = (typeof relatedArtifactTypeCodes)[number];
export const relatedArtifactTypeSchema: z.ZodEnum<{
  readonly [K in RelatedArtifactType]: K;
}> = /* @__PURE__ */ z.enum(relatedArtifactTypeCodes);

/** Claim Processing Codes: http://hl7.org/fhir/ValueSet/remittance-outcome */
export const remittanceOutcomeCodes = [
  "complete",
  "error",
  "partial",
  "queued",
] as const;
export type RemittanceOutcome = (typeof remittanceOutcomeCodes)[number];
export const remittanceOutcomeSchema: z.ZodEnum<{
  readonly [K in RemittanceOutcome]: K;
}> = /* @__PURE__ */ z.enum(remittanceOutcomeCodes);

/** repositoryType: http://hl7.org/fhir/ValueSet/repository-type */
export const repositoryTypeCodes = [
  "directlink",
  "login",
  "oauth",
  "openapi",
  "other",
] as const;
export type RepositoryType = (typeof repositoryTypeCodes)[number];
export const repositoryTypeSchema: z.ZodEnum<{
  readonly [K in RepositoryType]: K;
}> = /* @__PURE__ */ z.enum(repositoryTypeCodes);

/** RequestIntent: http://hl7.org/fhir/ValueSet/request-intent */
export const requestIntentCodes = [
  "directive",
  "filler-order",
  "instance-order",
  "option",
  "order",
  "original-order",
  "plan",
  "proposal",
  "reflex-order",
] as const;
export type RequestIntent = (typeof requestIntentCodes)[number];
export const requestIntentSchema: z.ZodEnum<{
  readonly [K in RequestIntent]: K;
}> = /* @__PURE__ */ z.enum(requestIntentCodes);

/** Request priority: http://hl7.org/fhir/ValueSet/request-priority */
export const requestPriorityCodes = [
  "asap",
  "routine",
  "stat",
  "urgent",
] as const;
export type RequestPriority = (typeof requestPriorityCodes)[number];
export const requestPrioritySchema: z.ZodEnum<{
  readonly [K in RequestPriority]: K;
}> = /* @__PURE__ */ z.enum(requestPriorityCodes);

/** RequestResourceType: http://hl7.org/fhir/ValueSet/request-resource-types */
export const requestResourceTypeCodes = [
  "Appointment",
  "AppointmentResponse",
  "CarePlan",
  "Claim",
  "CommunicationRequest",
  "Contract",
  "DeviceRequest",
  "EnrollmentRequest",
  "ImmunizationRecommendation",
  "MedicationRequest",
  "NutritionOrder",
  "ServiceRequest",
  "SupplyRequest",
  "Task",
  "VisionPrescription",
] as const;
export type RequestResourceType = (typeof requestResourceTypeCodes)[number];
export const requestResourceTypeSchema: z.ZodEnum<{
  readonly [K in RequestResourceType]: K;
}> = /* @__PURE__ */ z.enum(requestResourceTypeCodes);

/** RequestStatus: http://hl7.org/fhir/ValueSet/request-status */
export const requestStatusCodes = [
  "active",
  "completed",
  "draft",
  "entered-in-error",
  "on-hold",
  "revoked",
  "unknown",
] as const;
export type RequestStatus = (typeof requestStatusCodes)[number];
export const requestStatusSchema: z.ZodEnum<{
  readonly [K in RequestStatus]: K;
}> = /* @__PURE__ */ z.enum(requestStatusCodes);

/** ResearchElementType: http://hl7.org/fhir/ValueSet/research-element-type */
export const researchElementTypeCodes = [
  "exposure",
  "outcome",
  "population",
] as const;
export type ResearchElementType = (typeof researchElementTypeCodes)[number];
export const researchElementTypeSchema: z.ZodEnum<{
  readonly [K in ResearchElementType]: K;
}> = /* @__PURE__ */ z.enum(researchElementTypeCodes);

/** ResearchStudyStatus: http://hl7.org/fhir/ValueSet/research-study-status */
export const researchStudyStatusCodes = [
  "active",
  "administratively-completed",
  "approved",
  "closed-to-accrual",
  "closed-to-accrual-and-intervention",
  "completed",
  "disapproved",
  "in-review",
  "temporarily-closed-to-accrual",
  "temporarily-closed-to-accrual-and-intervention",
  "withdrawn",
] as const;
export type ResearchStudyStatus = (typeof researchStudyStatusCodes)[number];
export const researchStudyStatusSchema: z.ZodEnum<{
  readonly [K in ResearchStudyStatus]: K;
}> = /* @__PURE__ */ z.enum(researchStudyStatusCodes);

/** ResearchSubjectStatus: http://hl7.org/fhir/ValueSet/research-subject-status */
export const researchSubjectStatusCodes = [
  "candidate",
  "eligible",
  "follow-up",
  "ineligible",
  "not-registered",
  "off-study",
  "on-study",
  "on-study-intervention",
  "on-study-observation",
  "pending-on-study",
  "potential-candidate",
  "screening",
  "withdrawn",
] as const;
export type ResearchSubjectStatus = (typeof researchSubjectStatusCodes)[number];
export const researchSubjectStatusSchema: z.ZodEnum<{
  readonly [K in ResearchSubjectStatus]: K;
}> = /* @__PURE__ */ z.enum(researchSubjectStatusCodes);

/** ResourceVersionPolicy: http://hl7.org/fhir/ValueSet/versioning-policy */
export const resourceVersionPolicyCodes = [
  "no-version",
  "versioned",
  "versioned-update",
] as const;
export type ResourceVersionPolicy = (typeof resourceVersionPolicyCodes)[number];
export const resourceVersionPolicySchema: z.ZodEnum<{
  readonly [K in ResourceVersionPolicy]: K;
}> = /* @__PURE__ */ z.enum(resourceVersionPolicyCodes);

/** ResponseType: http://hl7.org/fhir/ValueSet/response-code */
export const responseTypeCodes = [
  "fatal-error",
  "ok",
  "transient-error",
] as const;
export type ResponseType = (typeof responseTypeCodes)[number];
export const responseTypeSchema: z.ZodEnum<{
  readonly [K in ResponseType]: K;
}> = /* @__PURE__ */ z.enum(responseTypeCodes);

/** RestfulCapabilityMode: http://hl7.org/fhir/ValueSet/restful-capability-mode */
export const restfulCapabilityModeCodes = ["client", "server"] as const;
export type RestfulCapabilityMode = (typeof restfulCapabilityModeCodes)[number];
export const restfulCapabilityModeSchema: z.ZodEnum<{
  readonly [K in RestfulCapabilityMode]: K;
}> = /* @__PURE__ */ z.enum(restfulCapabilityModeCodes);

/** SearchComparator: http://hl7.org/fhir/ValueSet/search-comparator */
export const searchComparatorCodes = [
  "ap",
  "eb",
  "eq",
  "ge",
  "gt",
  "le",
  "lt",
  "ne",
  "sa",
] as const;
export type SearchComparator = (typeof searchComparatorCodes)[number];
export const searchComparatorSchema: z.ZodEnum<{
  readonly [K in SearchComparator]: K;
}> = /* @__PURE__ */ z.enum(searchComparatorCodes);

/** SearchEntryMode: http://hl7.org/fhir/ValueSet/search-entry-mode */
export const searchEntryModeCodes = ["include", "match", "outcome"] as const;
export type SearchEntryMode = (typeof searchEntryModeCodes)[number];
export const searchEntryModeSchema: z.ZodEnum<{
  readonly [K in SearchEntryMode]: K;
}> = /* @__PURE__ */ z.enum(searchEntryModeCodes);

/** SearchModifierCode: http://hl7.org/fhir/ValueSet/search-modifier-code */
export const searchModifierCodes = [
  "above",
  "below",
  "contains",
  "exact",
  "identifier",
  "in",
  "missing",
  "not",
  "not-in",
  "ofType",
  "text",
  "type",
] as const;
export type SearchModifier = (typeof searchModifierCodes)[number];
export const searchModifierSchema: z.ZodEnum<{
  readonly [K in SearchModifier]: K;
}> = /* @__PURE__ */ z.enum(searchModifierCodes);

/** SearchParamType: http://hl7.org/fhir/ValueSet/search-param-type */
export const searchParamTypeCodes = [
  "composite",
  "date",
  "number",
  "quantity",
  "reference",
  "special",
  "string",
  "token",
  "uri",
] as const;
export type SearchParamType = (typeof searchParamTypeCodes)[number];
export const searchParamTypeSchema: z.ZodEnum<{
  readonly [K in SearchParamType]: K;
}> = /* @__PURE__ */ z.enum(searchParamTypeCodes);

/** SlicingRules: http://hl7.org/fhir/ValueSet/resource-slicing-rules */
export const slicingRulesCodes = ["closed", "open", "openAtEnd"] as const;
export type SlicingRules = (typeof slicingRulesCodes)[number];
export const slicingRulesSchema: z.ZodEnum<{
  readonly [K in SlicingRules]: K;
}> = /* @__PURE__ */ z.enum(slicingRulesCodes);

/** SlotStatus: http://hl7.org/fhir/ValueSet/slotstatus */
export const slotStatusCodes = [
  "busy",
  "busy-tentative",
  "busy-unavailable",
  "entered-in-error",
  "free",
] as const;
export type SlotStatus = (typeof slotStatusCodes)[number];
export const slotStatusSchema: z.ZodEnum<{ readonly [K in SlotStatus]: K }> =
  /* @__PURE__ */ z.enum(slotStatusCodes);

/** SortDirection: http://hl7.org/fhir/ValueSet/sort-direction */
export const sortDirectionCodes = ["ascending", "descending"] as const;
export type SortDirection = (typeof sortDirectionCodes)[number];
export const sortDirectionSchema: z.ZodEnum<{
  readonly [K in SortDirection]: K;
}> = /* @__PURE__ */ z.enum(sortDirectionCodes);

/** SPDXLicense: http://hl7.org/fhir/ValueSet/spdx-license */
export const spdxLicenseCodes = [
  "0BSD",
  "AAL",
  "ADSL",
  "AFL-1.1",
  "AFL-1.2",
  "AFL-2.0",
  "AFL-2.1",
  "AFL-3.0",
  "AGPL-1.0-only",
  "AGPL-1.0-or-later",
  "AGPL-3.0-only",
  "AGPL-3.0-or-later",
  "AMDPLPA",
  "AML",
  "AMPAS",
  "ANTLR-PD",
  "APAFML",
  "APL-1.0",
  "APSL-1.0",
  "APSL-1.1",
  "APSL-1.2",
  "APSL-2.0",
  "Abstyles",
  "Adobe-2006",
  "Adobe-Glyph",
  "Afmparse",
  "Aladdin",
  "Apache-1.0",
  "Apache-1.1",
  "Apache-2.0",
  "Artistic-1.0",
  "Artistic-1.0-Perl",
  "Artistic-1.0-cl8",
  "Artistic-2.0",
  "BSD-1-Clause",
  "BSD-2-Clause",
  "BSD-2-Clause-FreeBSD",
  "BSD-2-Clause-NetBSD",
  "BSD-2-Clause-Patent",
  "BSD-3-Clause",
  "BSD-3-Clause-Attribution",
  "BSD-3-Clause-Clear",
  "BSD-3-Clause-LBNL",
  "BSD-3-Clause-No-Nuclear-License",
  "BSD-3-Clause-No-Nuclear-License-2014",
  "BSD-3-Clause-No-Nuclear-Warranty",
  "BSD-4-Clause",
  "BSD-4-Clause-UC",
  "BSD-Protection",
  "BSD-Source-Code",
  "BSL-1.0",
  "Bahyph",
  "Barr",
  "Beerware",
  "BitTorrent-1.0",
  "BitTorrent-1.1",
  "Borceux",
  "CATOSL-1.1",
  "CC-BY-1.0",
  "CC-BY-2.0",
  "CC-BY-2.5",
  "CC-BY-3.0",
  "CC-BY-4.0",
  "CC-BY-NC-1.0",
  "CC-BY-NC-2.0",
  "CC-BY-NC-2.5",
  "CC-BY-NC-3.0",
  "CC-BY-NC-4.0",
  "CC-BY-NC-ND-1.0",
  "CC-BY-NC-ND-2.0",
  "CC-BY-NC-ND-2.5",
  "CC-BY-NC-ND-3.0",
  "CC-BY-NC-ND-4.0",
  "CC-BY-NC-SA-1.0",
  "CC-BY-NC-SA-2.0",
  "CC-BY-NC-SA-2.5",
  "CC-BY-NC-SA-3.0",
  "CC-BY-NC-SA-4.0",
  "CC-BY-ND-1.0",
  "CC-BY-ND-2.0",
  "CC-BY-ND-2.5",
  "CC-BY-ND-3.0",
  "CC-BY-ND-4.0",
  "CC-BY-SA-1.0",
  "CC-BY-SA-2.0",
  "CC-BY-SA-2.5",
  "CC-BY-SA-3.0",
  "CC-BY-SA-4.0",
  "CC0-1.0",
  "CDDL-1.0",
  "CDDL-1.1",
  "CDLA-Permissive-1.0",
  "CDLA-Sharing-1.0",
  "CECILL-1.0",
  "CECILL-1.1",
  "CECILL-2.0",
  "CECILL-2.1",
  "CECILL-B",
  "CECILL-C",
  "CNRI-Jython",
  "CNRI-Python",
  "CNRI-Python-GPL-Compatible",
  "CPAL-1.0",
  "CPL-1.0",
  "CPOL-1.02",
  "CUA-OPL-1.0",
  "Caldera",
  "ClArtistic",
  "Condor-1.1",
  "Crossword",
  "CrystalStacker",
  "Cube",
  "D-FSL-1.0",
  "DOC",
  "DSDP",
  "Dotseqn",
  "ECL-1.0",
  "ECL-2.0",
  "EFL-1.0",
  "EFL-2.0",
  "EPL-1.0",
  "EPL-2.0",
  "EUDatagrid",
  "EUPL-1.0",
  "EUPL-1.1",
  "EUPL-1.2",
  "Entessa",
  "ErlPL-1.1",
  "Eurosym",
  "FSFAP",
  "FSFUL",
  "FSFULLR",
  "FTL",
  "Fair",
  "Frameworx-1.0",
  "FreeImage",
  "GFDL-1.1-only",
  "GFDL-1.1-or-later",
  "GFDL-1.2-only",
  "GFDL-1.2-or-later",
  "GFDL-1.3-only",
  "GFDL-1.3-or-later",
  "GL2PS",
  "GPL-1.0-only",
  "GPL-1.0-or-later",
  "GPL-2.0-only",
  "GPL-2.0-or-later",
  "GPL-3.0-only",
  "GPL-3.0-or-later",
  "Giftware",
  "Glide",
  "Glulxe",
  "HPND",
  "HaskellReport",
  "IBM-pibs",
  "ICU",
  "IJG",
  "IPA",
  "IPL-1.0",
  "ISC",
  "ImageMagick",
  "Imlib2",
  "Info-ZIP",
  "Intel",
  "Intel-ACPI",
  "Interbase-1.0",
  "JSON",
  "JasPer-2.0",
  "LAL-1.2",
  "LAL-1.3",
  "LGPL-2.0-only",
  "LGPL-2.0-or-later",
  "LGPL-2.1-only",
  "LGPL-2.1-or-later",
  "LGPL-3.0-only",
  "LGPL-3.0-or-later",
  "LGPLLR",
  "LPL-1.0",
  "LPL-1.02",
  "LPPL-1.0",
  "LPPL-1.1",
  "LPPL-1.2",
  "LPPL-1.3a",
  "LPPL-1.3c",
  "Latex2e",
  "Leptonica",
  "LiLiQ-P-1.1",
  "LiLiQ-R-1.1",
  "LiLiQ-Rplus-1.1",
  "Libpng",
  "Linux-OpenIB",
  "MIT",
  "MIT-0",
  "MIT-CMU",
  "MIT-advertising",
  "MIT-enna",
  "MIT-feh",
  "MITNFA",
  "MPL-1.0",
  "MPL-1.1",
  "MPL-2.0",
  "MPL-2.0-no-copyleft-exception",
  "MS-PL",
  "MS-RL",
  "MTLL",
  "MakeIndex",
  "MirOS",
  "Motosoto",
  "Multics",
  "Mup",
  "NASA-1.3",
  "NBPL-1.0",
  "NCSA",
  "NGPL",
  "NLOD-1.0",
  "NLPL",
  "NOSL",
  "NPL-1.0",
  "NPL-1.1",
  "NPOSL-3.0",
  "NRL",
  "NTP",
  "Naumen",
  "Net-SNMP",
  "NetCDF",
  "Newsletr",
  "Nokia",
  "Noweb",
  "OCCT-PL",
  "OCLC-2.0",
  "ODbL-1.0",
  "OFL-1.0",
  "OFL-1.1",
  "OGTSL",
  "OLDAP-1.1",
  "OLDAP-1.2",
  "OLDAP-1.3",
  "OLDAP-1.4",
  "OLDAP-2.0",
  "OLDAP-2.0.1",
  "OLDAP-2.1",
  "OLDAP-2.2",
  "OLDAP-2.2.1",
  "OLDAP-2.2.2",
  "OLDAP-2.3",
  "OLDAP-2.4",
  "OLDAP-2.5",
  "OLDAP-2.6",
  "OLDAP-2.7",
  "OLDAP-2.8",
  "OML",
  "OPL-1.0",
  "OSET-PL-2.1",
  "OSL-1.0",
  "OSL-1.1",
  "OSL-2.0",
  "OSL-2.1",
  "OSL-3.0",
  "OpenSSL",
  "PDDL-1.0",
  "PHP-3.0",
  "PHP-3.01",
  "Plexus",
  "PostgreSQL",
  "Python-2.0",
  "QPL-1.0",
  "Qhull",
  "RHeCos-1.1",
  "RPL-1.1",
  "RPL-1.5",
  "RPSL-1.0",
  "RSA-MD",
  "RSCPL",
  "Rdisc",
  "Ruby",
  "SAX-PD",
  "SCEA",
  "SGI-B-1.0",
  "SGI-B-1.1",
  "SGI-B-2.0",
  "SISSL",
  "SISSL-1.2",
  "SMLNJ",
  "SMPPL",
  "SNIA",
  "SPL-1.0",
  "SWL",
  "Saxpath",
  "Sendmail",
  "SimPL-2.0",
  "Sleepycat",
  "Spencer-86",
  "Spencer-94",
  "Spencer-99",
  "SugarCRM-1.1.3",
  "TCL",
  "TCP-wrappers",
  "TMate",
  "TORQUE-1.1",
  "TOSL",
  "UPL-1.0",
  "Unicode-DFS-2015",
  "Unicode-DFS-2016",
  "Unicode-TOU",
  "Unlicense",
  "VOSTROM",
  "VSL-1.0",
  "Vim",
  "W3C",
  "W3C-19980720",
  "W3C-20150513",
  "WTFPL",
  "Watcom-1.0",
  "Wsuipa",
  "X11",
  "XFree86-1.1",
  "XSkat",
  "Xerox",
  "Xnet",
  "YPL-1.0",
  "YPL-1.1",
  "ZPL-1.1",
  "ZPL-2.0",
  "ZPL-2.1",
  "Zed",
  "Zend-2.0",
  "Zimbra-1.3",
  "Zimbra-1.4",
  "Zlib",
  "bzip2-1.0.5",
  "bzip2-1.0.6",
  "curl",
  "diffmark",
  "dvipdfm",
  "eGenix",
  "gSOAP-1.3b",
  "gnuplot",
  "iMatix",
  "libtiff",
  "mpich2",
  "not-open-source",
  "psfrag",
  "psutils",
  "xinetd",
  "xpp",
  "zlib-acknowledgement",
] as const;
export type SpdxLicense = (typeof spdxLicenseCodes)[number];
export const spdxLicenseSchema: z.ZodEnum<{ readonly [K in SpdxLicense]: K }> =
  /* @__PURE__ */ z.enum(spdxLicenseCodes);

/** SpecimenContainedPreference: http://hl7.org/fhir/ValueSet/specimen-contained-preference */
export const specimenContainedPreferenceCodes = [
  "alternate",
  "preferred",
] as const;
export type SpecimenContainedPreference =
  (typeof specimenContainedPreferenceCodes)[number];
export const specimenContainedPreferenceSchema: z.ZodEnum<{
  readonly [K in SpecimenContainedPreference]: K;
}> = /* @__PURE__ */ z.enum(specimenContainedPreferenceCodes);

/** SpecimenStatus: http://hl7.org/fhir/ValueSet/specimen-status */
export const specimenStatusCodes = [
  "available",
  "entered-in-error",
  "unavailable",
  "unsatisfactory",
] as const;
export type SpecimenStatus = (typeof specimenStatusCodes)[number];
export const specimenStatusSchema: z.ZodEnum<{
  readonly [K in SpecimenStatus]: K;
}> = /* @__PURE__ */ z.enum(specimenStatusCodes);

/** strandType: http://hl7.org/fhir/ValueSet/strand-type */
export const strandTypeCodes = ["crick", "watson"] as const;
export type StrandType = (typeof strandTypeCodes)[number];
export const strandTypeSchema: z.ZodEnum<{ readonly [K in StrandType]: K }> =
  /* @__PURE__ */ z.enum(strandTypeCodes);

/** StructureDefinitionKind: http://hl7.org/fhir/ValueSet/structure-definition-kind */
export const structureDefinitionKindCodes = [
  "complex-type",
  "logical",
  "primitive-type",
  "resource",
] as const;
export type StructureDefinitionKind =
  (typeof structureDefinitionKindCodes)[number];
export const structureDefinitionKindSchema: z.ZodEnum<{
  readonly [K in StructureDefinitionKind]: K;
}> = /* @__PURE__ */ z.enum(structureDefinitionKindCodes);

/** StructureMapContextType: http://hl7.org/fhir/ValueSet/map-context-type */
export const structureMapContextTypeCodes = ["type", "variable"] as const;
export type StructureMapContextType =
  (typeof structureMapContextTypeCodes)[number];
export const structureMapContextTypeSchema: z.ZodEnum<{
  readonly [K in StructureMapContextType]: K;
}> = /* @__PURE__ */ z.enum(structureMapContextTypeCodes);

/** StructureMapGroupTypeMode: http://hl7.org/fhir/ValueSet/map-group-type-mode */
export const structureMapGroupTypeModeCodes = [
  "none",
  "type-and-types",
  "types",
] as const;
export type StructureMapGroupTypeMode =
  (typeof structureMapGroupTypeModeCodes)[number];
export const structureMapGroupTypeModeSchema: z.ZodEnum<{
  readonly [K in StructureMapGroupTypeMode]: K;
}> = /* @__PURE__ */ z.enum(structureMapGroupTypeModeCodes);

/** StructureMapInputMode: http://hl7.org/fhir/ValueSet/map-input-mode */
export const structureMapInputModeCodes = ["source", "target"] as const;
export type StructureMapInputMode = (typeof structureMapInputModeCodes)[number];
export const structureMapInputModeSchema: z.ZodEnum<{
  readonly [K in StructureMapInputMode]: K;
}> = /* @__PURE__ */ z.enum(structureMapInputModeCodes);

/** StructureMapModelMode: http://hl7.org/fhir/ValueSet/map-model-mode */
export const structureMapModelModeCodes = [
  "produced",
  "queried",
  "source",
  "target",
] as const;
export type StructureMapModelMode = (typeof structureMapModelModeCodes)[number];
export const structureMapModelModeSchema: z.ZodEnum<{
  readonly [K in StructureMapModelMode]: K;
}> = /* @__PURE__ */ z.enum(structureMapModelModeCodes);

/** StructureMapSourceListMode: http://hl7.org/fhir/ValueSet/map-source-list-mode */
export const structureMapSourceListModeCodes = [
  "first",
  "last",
  "not_first",
  "not_last",
  "only_one",
] as const;
export type StructureMapSourceListMode =
  (typeof structureMapSourceListModeCodes)[number];
export const structureMapSourceListModeSchema: z.ZodEnum<{
  readonly [K in StructureMapSourceListMode]: K;
}> = /* @__PURE__ */ z.enum(structureMapSourceListModeCodes);

/** StructureMapTargetListMode: http://hl7.org/fhir/ValueSet/map-target-list-mode */
export const structureMapTargetListModeCodes = [
  "collate",
  "first",
  "last",
  "share",
] as const;
export type StructureMapTargetListMode =
  (typeof structureMapTargetListModeCodes)[number];
export const structureMapTargetListModeSchema: z.ZodEnum<{
  readonly [K in StructureMapTargetListMode]: K;
}> = /* @__PURE__ */ z.enum(structureMapTargetListModeCodes);

/** StructureMapTransform: http://hl7.org/fhir/ValueSet/map-transform */
export const structureMapTransformCodes = [
  "append",
  "c",
  "cast",
  "cc",
  "copy",
  "cp",
  "create",
  "dateOp",
  "escape",
  "evaluate",
  "id",
  "pointer",
  "qty",
  "reference",
  "translate",
  "truncate",
  "uuid",
] as const;
export type StructureMapTransform = (typeof structureMapTransformCodes)[number];
export const structureMapTransformSchema: z.ZodEnum<{
  readonly [K in StructureMapTransform]: K;
}> = /* @__PURE__ */ z.enum(structureMapTransformCodes);

/** SubscriptionChannelType: http://hl7.org/fhir/ValueSet/subscription-channel-type */
export const subscriptionChannelTypeCodes = [
  "email",
  "message",
  "rest-hook",
  "sms",
  "websocket",
] as const;
export type SubscriptionChannelType =
  (typeof subscriptionChannelTypeCodes)[number];
export const subscriptionChannelTypeSchema: z.ZodEnum<{
  readonly [K in SubscriptionChannelType]: K;
}> = /* @__PURE__ */ z.enum(subscriptionChannelTypeCodes);

/** SubscriptionStatus: http://hl7.org/fhir/ValueSet/subscription-status */
export const subscriptionStatusCodes = [
  "active",
  "error",
  "off",
  "requested",
] as const;
export type SubscriptionStatus = (typeof subscriptionStatusCodes)[number];
export const subscriptionStatusSchema: z.ZodEnum<{
  readonly [K in SubscriptionStatus]: K;
}> = /* @__PURE__ */ z.enum(subscriptionStatusCodes);

/** SupplyDeliveryStatus: http://hl7.org/fhir/ValueSet/supplydelivery-status */
export const supplyDeliveryStatusCodes = [
  "abandoned",
  "completed",
  "entered-in-error",
  "in-progress",
] as const;
export type SupplyDeliveryStatus = (typeof supplyDeliveryStatusCodes)[number];
export const supplyDeliveryStatusSchema: z.ZodEnum<{
  readonly [K in SupplyDeliveryStatus]: K;
}> = /* @__PURE__ */ z.enum(supplyDeliveryStatusCodes);

/** SupplyRequestStatus: http://hl7.org/fhir/ValueSet/supplyrequest-status */
export const supplyRequestStatusCodes = [
  "active",
  "cancelled",
  "completed",
  "draft",
  "entered-in-error",
  "suspended",
  "unknown",
] as const;
export type SupplyRequestStatus = (typeof supplyRequestStatusCodes)[number];
export const supplyRequestStatusSchema: z.ZodEnum<{
  readonly [K in SupplyRequestStatus]: K;
}> = /* @__PURE__ */ z.enum(supplyRequestStatusCodes);

/** SystemRestfulInteraction: http://hl7.org/fhir/ValueSet/system-restful-interaction */
export const systemRestfulInteractionCodes = [
  "batch",
  "history-system",
  "search-system",
  "transaction",
] as const;
export type SystemRestfulInteraction =
  (typeof systemRestfulInteractionCodes)[number];
export const systemRestfulInteractionSchema: z.ZodEnum<{
  readonly [K in SystemRestfulInteraction]: K;
}> = /* @__PURE__ */ z.enum(systemRestfulInteractionCodes);

/** TaskIntent: http://hl7.org/fhir/ValueSet/task-intent */
export const taskIntentCodes = [
  "filler-order",
  "instance-order",
  "option",
  "order",
  "original-order",
  "plan",
  "proposal",
  "reflex-order",
  "unknown",
] as const;
export type TaskIntent = (typeof taskIntentCodes)[number];
export const taskIntentSchema: z.ZodEnum<{ readonly [K in TaskIntent]: K }> =
  /* @__PURE__ */ z.enum(taskIntentCodes);

/** TaskStatus: http://hl7.org/fhir/ValueSet/task-status */
export const taskStatusCodes = [
  "accepted",
  "cancelled",
  "completed",
  "draft",
  "entered-in-error",
  "failed",
  "in-progress",
  "on-hold",
  "ready",
  "received",
  "rejected",
  "requested",
] as const;
export type TaskStatus = (typeof taskStatusCodes)[number];
export const taskStatusSchema: z.ZodEnum<{ readonly [K in TaskStatus]: K }> =
  /* @__PURE__ */ z.enum(taskStatusCodes);

/** TestReportActionResult: http://hl7.org/fhir/ValueSet/report-action-result-codes */
export const testReportActionResultCodes = [
  "error",
  "fail",
  "pass",
  "skip",
  "warning",
] as const;
export type TestReportActionResult =
  (typeof testReportActionResultCodes)[number];
export const testReportActionResultSchema: z.ZodEnum<{
  readonly [K in TestReportActionResult]: K;
}> = /* @__PURE__ */ z.enum(testReportActionResultCodes);

/** TestReportParticipantType: http://hl7.org/fhir/ValueSet/report-participant-type */
export const testReportParticipantTypeCodes = [
  "client",
  "server",
  "test-engine",
] as const;
export type TestReportParticipantType =
  (typeof testReportParticipantTypeCodes)[number];
export const testReportParticipantTypeSchema: z.ZodEnum<{
  readonly [K in TestReportParticipantType]: K;
}> = /* @__PURE__ */ z.enum(testReportParticipantTypeCodes);

/** TestReportResult: http://hl7.org/fhir/ValueSet/report-result-codes */
export const testReportResultCodes = ["fail", "pass", "pending"] as const;
export type TestReportResult = (typeof testReportResultCodes)[number];
export const testReportResultSchema: z.ZodEnum<{
  readonly [K in TestReportResult]: K;
}> = /* @__PURE__ */ z.enum(testReportResultCodes);

/** TestReportStatus: http://hl7.org/fhir/ValueSet/report-status-codes */
export const testReportStatusCodes = [
  "completed",
  "entered-in-error",
  "in-progress",
  "stopped",
  "waiting",
] as const;
export type TestReportStatus = (typeof testReportStatusCodes)[number];
export const testReportStatusSchema: z.ZodEnum<{
  readonly [K in TestReportStatus]: K;
}> = /* @__PURE__ */ z.enum(testReportStatusCodes);

/** TestScriptRequestMethodCode: http://hl7.org/fhir/ValueSet/http-operations */
export const testScriptRequestMethodCodes = [
  "delete",
  "get",
  "head",
  "options",
  "patch",
  "post",
  "put",
] as const;
export type TestScriptRequestMethod =
  (typeof testScriptRequestMethodCodes)[number];
export const testScriptRequestMethodSchema: z.ZodEnum<{
  readonly [K in TestScriptRequestMethod]: K;
}> = /* @__PURE__ */ z.enum(testScriptRequestMethodCodes);

/** TriggerType: http://hl7.org/fhir/ValueSet/trigger-type */
export const triggerTypeCodes = [
  "data-access-ended",
  "data-accessed",
  "data-added",
  "data-changed",
  "data-modified",
  "data-removed",
  "named-event",
  "periodic",
] as const;
export type TriggerType = (typeof triggerTypeCodes)[number];
export const triggerTypeSchema: z.ZodEnum<{ readonly [K in TriggerType]: K }> =
  /* @__PURE__ */ z.enum(triggerTypeCodes);

/** TypeDerivationRule: http://hl7.org/fhir/ValueSet/type-derivation-rule */
export const typeDerivationRuleCodes = [
  "constraint",
  "specialization",
] as const;
export type TypeDerivationRule = (typeof typeDerivationRuleCodes)[number];
export const typeDerivationRuleSchema: z.ZodEnum<{
  readonly [K in TypeDerivationRule]: K;
}> = /* @__PURE__ */ z.enum(typeDerivationRuleCodes);

/** TypeRestfulInteraction: http://hl7.org/fhir/ValueSet/type-restful-interaction */
export const typeRestfulInteractionCodes = [
  "create",
  "delete",
  "history-instance",
  "history-type",
  "patch",
  "read",
  "search-type",
  "update",
  "vread",
] as const;
export type TypeRestfulInteraction =
  (typeof typeRestfulInteractionCodes)[number];
export const typeRestfulInteractionSchema: z.ZodEnum<{
  readonly [K in TypeRestfulInteraction]: K;
}> = /* @__PURE__ */ z.enum(typeRestfulInteractionCodes);

/** UDIEntryType: http://hl7.org/fhir/ValueSet/udi-entry-type */
export const udiEntryTypeCodes = [
  "barcode",
  "card",
  "manual",
  "rfid",
  "self-reported",
  "unknown",
] as const;
export type UdiEntryType = (typeof udiEntryTypeCodes)[number];
export const udiEntryTypeSchema: z.ZodEnum<{
  readonly [K in UdiEntryType]: K;
}> = /* @__PURE__ */ z.enum(udiEntryTypeCodes);

/** UnitsOfTime: http://hl7.org/fhir/ValueSet/units-of-time */
export const unitsOfTimeCodes = [
  "a",
  "d",
  "h",
  "min",
  "mo",
  "s",
  "wk",
] as const;
export type UnitsOfTime = (typeof unitsOfTimeCodes)[number];
export const unitsOfTimeSchema: z.ZodEnum<{ readonly [K in UnitsOfTime]: K }> =
  /* @__PURE__ */ z.enum(unitsOfTimeCodes);

/** V3 Value SetConfidentialityClassification: http://terminology.hl7.org/ValueSet/v3-ConfidentialityClassification */
export const v3ConfidentialityClassificationCodes = [
  "L",
  "M",
  "N",
  "R",
  "U",
  "V",
] as const;
export type V3ConfidentialityClassification =
  (typeof v3ConfidentialityClassificationCodes)[number];
export const v3ConfidentialityClassificationSchema: z.ZodEnum<{
  readonly [K in V3ConfidentialityClassification]: K;
}> = /* @__PURE__ */ z.enum(v3ConfidentialityClassificationCodes);

/** Status: http://hl7.org/fhir/ValueSet/verificationresult-status */
export const verificationResultStatusCodes = [
  "attested",
  "in-process",
  "req-revalid",
  "reval-fail",
  "val-fail",
  "validated",
] as const;
export type VerificationResultStatus =
  (typeof verificationResultStatusCodes)[number];
export const verificationResultStatusSchema: z.ZodEnum<{
  readonly [K in VerificationResultStatus]: K;
}> = /* @__PURE__ */ z.enum(verificationResultStatusCodes);

/** VisionBase: http://hl7.org/fhir/ValueSet/vision-base-codes */
export const visionBaseCodes = ["down", "in", "out", "up"] as const;
export type VisionBase = (typeof visionBaseCodes)[number];
export const visionBaseSchema: z.ZodEnum<{ readonly [K in VisionBase]: K }> =
  /* @__PURE__ */ z.enum(visionBaseCodes);

/** VisionEyes: http://hl7.org/fhir/ValueSet/vision-eye-codes */
export const visionEyesCodes = ["left", "right"] as const;
export type VisionEyes = (typeof visionEyesCodes)[number];
export const visionEyesSchema: z.ZodEnum<{ readonly [K in VisionEyes]: K }> =
  /* @__PURE__ */ z.enum(visionEyesCodes);

/** XPathUsageType: http://hl7.org/fhir/ValueSet/search-xpath-usage */
export const xPathUsageTypeCodes = [
  "distance",
  "nearby",
  "normal",
  "other",
  "phonetic",
] as const;
export type XPathUsageType = (typeof xPathUsageTypeCodes)[number];
export const xPathUsageTypeSchema: z.ZodEnum<{
  readonly [K in XPathUsageType]: K;
}> = /* @__PURE__ */ z.enum(xPathUsageTypeCodes);
