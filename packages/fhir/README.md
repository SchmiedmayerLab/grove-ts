<!--

This source file is part of the Grove open-source project

SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)

SPDX-License-Identifier: MIT

-->

# Grove FHIR

[![Build and Test](https://github.com/SchmiedmayerLab/grove-ts/actions/workflows/build-and-test.yml/badge.svg)](https://github.com/SchmiedmayerLab/grove-ts/actions/workflows/build-and-test.yml)
[![codecov](https://codecov.io/gh/SchmiedmayerLab/grove-ts/graph/badge.svg)](https://codecov.io/gh/SchmiedmayerLab/grove-ts)

Type-safe FHIR R4B resource schemas and utilities for TypeScript applications. This package provides comprehensive [Zod](https://zod.dev) schemas for FHIR (Fast Healthcare Interoperability Resources) data validation, making it easy to work with healthcare data in TypeScript applications, including those built on Firebase Functions and Firestore.

This package is part of the [Grove](https://github.com/SchmiedmayerLab/grove-ts) project, bringing standardized healthcare data exchange to TypeScript applications.

## Why Use This Package?

Working with FHIR resources in TypeScript can be challenging due to their complex, nested structures and strict validation requirements. This package solves that by providing:

- **Type Safety**: Leverage TypeScript's type system with automatically generated types from Zod schemas
- **Runtime Validation**: Validate FHIR resources at runtime to catch data issues early
- **Framework Agnostic**: Plain TypeScript/Zod schemas that work anywhere, including Firebase Functions and Firestore
- **Standards Compliance**: Schemas based on FHIR R4B specification
- **Developer Experience**: Intuitive API with helpful utility methods

## Installation

```bash
npm install @schmiedmayerlab/grove-fhir
```

## Features

- **Comprehensive FHIR Resources**: Schemas for 40+ FHIR resources including Patient, Observation, Medication, Appointment, and more
- **FHIR Elements**: Support for all FHIR data types (CodeableConcept, Quantity, Reference, etc.)
- **Value Sets**: Pre-defined schemas for FHIR value sets and enumerations
- **Helper Methods**: Convenient utilities for working with coded concepts and extensions
- **Full Type Inference**: Get complete TypeScript autocompletion and type checking

### Supported FHIR Resources

Patient, Practitioner, Observation, Medication, MedicationRequest, Appointment, AllergyIntolerance, Condition, Procedure, DiagnosticReport, Immunization, Questionnaire, QuestionnaireResponse, and many more. See the [full list](./src/index.ts).

## Quick Start

### Validating FHIR Resources

```typescript
import { FhirPatient } from "@schmiedmayerlab/grove-fhir";

// Parse and validate a patient resource
const rawData = {
  resourceType: "Patient",
  id: "patient-123",
  name: [
    {
      use: "official",
      family: "Smith",
      given: ["John", "Michael"],
    },
  ],
  gender: "male",
  birthDate: "1980-01-15",
};

// Validate the data and get a typed resource
const patient = FhirPatient.parse(rawData);
console.log(patient.value.name?.[0]?.family); // 'Smith'
```

### Working with Observations

```typescript
import { FhirObservation } from "@schmiedmayerlab/grove-fhir";

const observationData = {
  resourceType: "Observation",
  status: "final",
  code: {
    coding: [
      {
        system: "http://loinc.org",
        code: "29463-7",
        display: "Body Weight",
      },
    ],
  },
  subject: {
    reference: "Patient/patient-123",
  },
  valueQuantity: {
    value: 72.5,
    unit: "kg",
    system: "http://unitsofmeasure.org",
    code: "kg",
  },
};

const observation = FhirObservation.parse(observationData);
console.log(observation.value.valueQuantity?.value); // 72.5
```

### Using Helper Methods

```typescript
import { FhirCondition } from "@schmiedmayerlab/grove-fhir";

const condition = FhirCondition.parse({
  resourceType: "Condition",
  code: {
    coding: [
      {
        system: "http://snomed.info/sct",
        code: "73211009",
        display: "Diabetes mellitus",
      },
    ],
  },
  // ... other fields
});

// Check if condition contains specific coding
const hasDiabetes = condition.containsCoding(condition.value.code, [
  {
    system: "http://snomed.info/sct",
    code: "73211009",
  },
]);

// Extract codes from CodeableConcept
const codes = condition.codes(condition.value.code, {
  system: "http://snomed.info/sct",
});
console.log(codes); // ['73211009']
```

### Firebase Functions Integration

```typescript
import { FhirPatient } from "@schmiedmayerlab/grove-fhir";
import { getFirestore } from "firebase-admin/firestore";
import { onCall } from "firebase-functions/v2/https";

export const createPatient = onCall(async (request) => {
  const patientData = request.data;

  // Validate the patient data
  const patient = FhirPatient.parse(patientData);

  // Store in Firestore
  const firestore = getFirestore();
  await firestore
    .collection("patients")
    .doc(patient.value.id)
    .set(patient.value);

  return { success: true, id: patient.value.id };
});
```

### Firestore Integration

```typescript
import { FhirObservation } from "@schmiedmayerlab/grove-fhir";
import { getFirestore } from "firebase-admin/firestore";

const firestore = getFirestore();

// Read and validate from Firestore
const doc = await firestore.collection("observations").doc("obs-123").get();
const observation = FhirObservation.parse(doc.data());

// Write validated data to Firestore
const newObservation = FhirObservation.parse({/* ... */});
await firestore
  .collection("observations")
  .doc(newObservation.value.id)
  .set(newObservation.value);
```

## API Overview

### Resource Classes

All FHIR resources are exported as classes that extend `FhirDomainResource`:

```typescript
import {
  FhirPatient,
  FhirObservation,
  FhirMedicationRequest,
  FhirAppointment,
} from "@schmiedmayerlab/grove-fhir";

// Each resource has a parse method
const patient = FhirPatient.parse(rawData);

// Access the validated value
console.log(patient.value); // Typed FHIR Patient resource
```

### Helper Methods

The `FhirDomainResource` base class provides useful utilities:

- **`codes(concept, filter)`**: Extract code values from a CodeableConcept
- **`containsCoding(concept, filter)`**: Check if a CodeableConcept contains specific codings
- **`getExtension(url)`**: Retrieve extensions by URL

### Type Safety

All schemas provide full TypeScript type inference:

```typescript
import { type Patient } from "fhir/r4b.js";

// The parsed value is fully typed
const patient = FhirPatient.parse(data);
const name: string | undefined = patient.value.name?.[0]?.family;
```

## Questionnaire Authoring Data

The `@schmiedmayerlab/grove-fhir/questionnaire-authoring` entry point provides a readonly projection of a pinned Grove FHIR R4 guide revision.

```typescript
import { questionnaireAuthoringData } from "@schmiedmayerlab/grove-fhir/questionnaire-authoring";

const { revision, profiles, extensions, measurements, coverage } =
  questionnaireAuthoringData;
```

Use `measurements` for authoring choices and previews.
Each entry describes its Mobile Observation profile, primary coding, category when specified, and coded units or results.
Components include their own codes, value facts, and slice cardinalities.
The `coverage` array reports the catalog's questionnaire status for every measurement ID.
The profile URLs and extension slice references come from the generated guide profiles.
Each extension slice changed or introduced by the Grove profile carries its resolved `min` and `max` from the snapshot.
Extension references keep a separate `version` field when the profile specifies one and can include a `fixedValueCoding` for a constrained value.

Use `quantity.unit` for the normalized Observation Quantity unit label.
For Questionnaire `unitOption`, use the system and code from `quantity` and include `quantity.authoringDisplay` when present.
The authoring display is projected from the Home Vitals Questionnaire example by exact system and code.
For blood pressure, the Questionnaire Coding display is `mm[Hg]` and the Observation Quantity unit is `mmHg`.
Other units without a matching example leave `authoringDisplay` absent.

Use `revision` and the package digests to associate authoring choices and annotations with the active guide artifacts.
Use `questionnaireSubjectType` as the sole entry in the Questionnaire's `subjectType` array.
Use the guide validator for instance conformance and Grove Swift for QuestionnaireResponse extraction.
See the [Grove FHIR notices](GROVE-FHIR-NOTICE.md) for source attribution.

### Data Preparation

From the grove-ts root, run the command with a grove-fhir checkout containing the signed commit and the Trove validator directory containing the matching `manifest.json` and `snapshot/<revision>/` archives.

```bash
python3 scripts/prepare-questionnaire-authoring.py /path/to/grove-fhir /path/to/TroveInfrastructure/validator --check
```

The Trove validator manifest supplies the exact source revision and both package digests.
For a snapshot, the script verifies the commit signature and reads the archives from the manifest's snapshot directory.
For a release, pass `--release-packages /path/to/fetched/packages` with the archives fetched by the validator.
The release must have a signed tag that resolves to the exact source commit named in the validator manifest.
Both paths verify the source archive hash, package hashes and declared FHIR package identities.
The catalog is read from the verified source tree.

The `--check` flag compares the projection byte for byte.
Omit it to write the projection from the approved guide input.
Compare the new facts with the guide's fixtures before adopting a new revision.

## License

This project is licensed under the MIT License. See [Licenses](https://github.com/SchmiedmayerLab/grove-ts/tree/main/LICENSES) for more information.

## Contributors

This project is developed as part of the Schmiedmayer Lab at Stanford University.
See the repository's [CONTRIBUTORS.md](../../CONTRIBUTORS.md).
