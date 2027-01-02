//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:providers` after changing the generator or grove-fhir.json.
//

/** The constants of the Grove FHIR exchange protocol. */
export const protocol = {
  identityDomain: "org.grovealliance.fhir.identity.v0",
  identityRoles: {
    "provider-record": "source-record",
    "provider-output": "source-output",
    "device-snapshot": "device-snapshot",
    "record-version": "record-version",
  },
  identifierRoleSystem:
    "https://grovealliance.org/fhir/mobile/CodeSystem/grove-identifier-role",
  recordContentDomain: "org.grovealliance.fhir.record-content.v0",
  fullUrlNamespace: "43df4575-bff7-5a57-9a80-2472cd2b0623",
  bundleProfile:
    "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-mobile-exchange-bundle",
  provenanceProfile:
    "https://grovealliance.org/fhir/providers/StructureDefinition/providers-conversion-provenance",
  entryKeyExtension:
    "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-exchange-entry-key",
  recordVersionExtension:
    "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-record-version",
  providerExtension:
    "https://grovealliance.org/fhir/providers/StructureDefinition/provider",
  sourceTypeExtension:
    "https://grovealliance.org/fhir/providers/StructureDefinition/provider-source-type",
  applicationVersionCoding: {
    system: "urn:iso:std:iso:11073:10101",
    version: "2024-12-05",
    code: "531975",
    display: "MDC_ID_PROD_SPEC_SW",
  },
  manualEntry: {
    url: "https://grovealliance.org/fhir/mobile/StructureDefinition/grove-recording-method",
    valueCoding: {
      system:
        "https://grovealliance.org/fhir/mobile/CodeSystem/grove-recording-method",
      code: "manual-entry",
      display: "Manual entry",
    },
  },
} as const;
