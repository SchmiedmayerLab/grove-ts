<!--

This source file is part of the Grove open-source project

SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)

SPDX-License-Identifier: MIT

-->

# Grove FHIR

[![Build and Test](https://github.com/SchmiedmayerLab/grove-ts/actions/workflows/build-and-test.yml/badge.svg)](https://github.com/SchmiedmayerLab/grove-ts/actions/workflows/build-and-test.yml)
[![codecov](https://codecov.io/gh/SchmiedmayerLab/grove-ts/graph/badge.svg)](https://codecov.io/gh/SchmiedmayerLab/grove-ts)

[Zod](https://zod.dev) schemas for every FHIR R4 resource and datatype, generated from the HL7 StructureDefinitions of `hl7.fhir.r4.core` 4.0.1.
The [Grove FHIR Implementation Guides](https://github.com/SchmiedmayerLab/grove-fhir) build on FHIR R4, and so does this package.
The package also provides the data of these guides that a Questionnaire editor needs, and converts records of Withings, Oura and Google Health to FHIR.

## Installation

```bash
npm install @schmiedmayerlab/grove-fhir zod
```

`zod` 4 is a peer dependency, so the schemas and the application share one Zod instance.

## Validating Resources

Each FHIR type has a schema named after it, such as `patientSchema`, `observationSchema`, `questionnaireSchema` or `codingSchema`.
A schema's output type is the matching type from [`@types/fhir`](https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/fhir) (`fhir4`), adjusted by `FhirJson` to the JSON form.

```typescript
import { observationSchema } from "@schmiedmayerlab/grove-fhir";

const result = observationSchema.safeParse({
  resourceType: "Observation",
  status: "final",
  code: { coding: [{ system: "http://loinc.org", code: "29463-7" }] },
  valueQuantity: {
    value: 72.5,
    unit: "kg",
    system: "http://unitsofmeasure.org",
    code: "kg",
  },
});

if (!result.success) {
  console.log(result.error.issues);
}
```

Each value set that a required binding names has a schema, its codes and a literal union type, for example `observationStatusSchema`, `observationStatusCodes` and `ObservationStatus`.
The resource schemas use these value-set schemas for their bound codes.

`FhirJson<T>` is the JSON form of an `@types/fhir` type: a repeating primitive may hold `null` beside its `_field` metadata, and a primitive may exist through its `_field` element alone.
It types parsed data, and data an application builds can use it or the plain `@types/fhir` type.

`resourceSchema` accepts any resource and validates it with the schema its `resourceType` names.
`contained` resources and `Bundle.entry.resource` are validated the same way.

## Helper Functions

The package exports plain functions on FHIR JSON, grouped in one module per FHIR type.
Each module is a namespace at the root and a subpath of its own, named in kebab case.

```typescript
import {
  CodeableConcept,
  DateTime,
  Observation,
} from "@schmiedmayerlab/grove-fhir";
// or: import { effective } from "@schmiedmayerlab/grove-fhir/observation";

const effective = Observation.effective(observation);
const start = DateTime.start(effective);
const label = CodeableConcept.display(observation.code);
```

Every choice element, such as `Observation.effective[x]`, has a generated accessor that returns the one alternative present as `{ type, value }`, with `element` for the `_` sibling of a primitive.
It returns `undefined` when no alternative or more than one is present.

The datatype modules cover codings and concepts (`Coding`, `CodeableConcept`), `Identifier`, `Extension`, `HumanName`, `ContactPoint`, `Period`, `DateTime`, `Reference`, `Bundle`, `Annotation` and `Attachment`.
A few resource modules add functions with clinical meaning, such as `Patient.ageInYears`, `Condition.isActive` and `QuestionnaireResponse.items`.
Every function takes `ReadonlyFhirJson<T>`, so it accepts parsed schema output, a plain `@types/fhir` value and frozen data, and it returns `undefined` rather than throwing on absent or malformed values.
`DateTime.toDate` reads a `date` as local midnight of its calendar day and a timestamp as the instant it names, and `DateTime.span` gives a partial date's first and last instant.
`Period` functions treat an absent period or side as unbounded and a malformed side as no period at all.
`Bundle.resolve` matches an absolute reference, including `urn:uuid:` and versioned ones, against `fullUrl`, and a relative `Type/id` reference against the entry resources.

## Questionnaire Authoring Data

`@schmiedmayerlab/grove-fhir/questionnaire-authoring` provides the facts a Questionnaire editor needs from the [Grove FHIR Implementation Guides](https://github.com/SchmiedmayerLab/grove-fhir), as typed data that needs no Zod at run time.

```typescript
import { questionnaireAuthoringData } from "@schmiedmayerlab/grove-fhir/questionnaire-authoring";

for (const measurement of questionnaireAuthoringData.measurements) {
  if (measurement.valueKind === "quantity") {
    console.log(measurement.title, measurement.quantity.unit);
  }
}
```

`extensions` lists the profile's extension slices, `coverage` the guide's status of every measurement, and `revision` and `packages` the guide release the data comes from.
A `unitOption` Coding displays its UCUM code; `quantity.unit` is the unit label of the Observation.
`@schmiedmayerlab/grove-fhir/questionnaire-authoring/schemas` has the Zod schemas of the data.
The [Grove FHIR notice](GROVE-FHIR-NOTICE.md) covers the LOINC, UCUM and FHIR content.

## Questionnaire Translations

`@schmiedmayerlab/grove-fhir/questionnaire-translation` lists the texts of a FHIR Questionnaire that a participant sees, the languages it offers, and the texts without a translation, by the rules of the Grove FHIR Questionnaire guide.
A text in the base language has no translation of its own, so skip that language when you look for missing ones.

```typescript
import {
  questionnaireLanguages,
  untranslatedTexts,
} from "@schmiedmayerlab/grove-fhir/questionnaire-translation";

for (const language of questionnaireLanguages(questionnaire)) {
  if (language !== questionnaire.language) {
    console.log(language, untranslatedTexts(questionnaire, language));
  }
}
```

`questionnaireTranslatableTexts` has the rules themselves, and its `revision` names the guide commit they come from.
The guide's shared test cases are published as `@schmiedmayerlab/grove-fhir/questionnaire-translation-cases.json`.

## Provider Records

The subpaths `./withings`, `./oura` and `./google-health` convert the JSON these providers return into the exchange records of the [Grove FHIR provider guides](https://grovealliance.org/fhir/providers/).
The application fetches the data; the package only converts it, in Node.js and in browsers.

`createProducer` takes what the records of one participant for one destination share:

```typescript
import { createProducer } from "@schmiedmayerlab/grove-fhir/exchange";

const producer = await createProducer({
  identity: {
    root: "https://study.example.org/fhir",
    keyId: "study-1",
    epoch: 1,
    key, // Uint8Array, at least 32 secret bytes
  },
  subject: {
    system: "https://study.example.org/fhir/identifiers/participant",
    value: "participant-001",
  },
  application: { name: "Study Backend", version: "1.4.0" },
});
```

```typescript
import { convertDataPoint } from "@schmiedmayerlab/grove-fhir/google-health";
import { convertDailyActivity } from "@schmiedmayerlab/grove-fhir/oura";
import { convertMeasureGroup } from "@schmiedmayerlab/grove-fhir/withings";

// One group of a getmeas response: one result for each source token of the group.
const { measuregrps, timezone } = response.body;
const measures = await convertMeasureGroup(measuregrps[0], timezone, {
  producer,
  account,
  recordedAt,
});

// A daily_activity document: one result whose record holds steps, energy and distance.
const activity = await convertDailyActivity(document, {
  producer,
  documentKeySpace,
  recordedAt,
  timeZone,
});

// A data point of any structured type, such as weight or sleep.
const point = await convertDataPoint(dataPoint, {
  producer,
  account,
  recordedAt,
  timeZone,
});
```

- `account` is the deployment's pseudonym of the provider account, and `documentKeySpace` its name for Oura's global document identifiers.
- `recordedAt` belongs to one source record and is stored with it.
  A first conversion uses the current time.
  Convert fetched data with the stored instant first: if `record.version` differs from the stored version, or the conversion is refused at `recordedAt` because Withings states a later change, the content changed, so convert it again with the current time.
- `timeZone` is the IANA name of the participant's zone on that day, in its exact spelling, from the device or the participant, never the server's.
- `importKey` identifies a source record that has no identifier of its own: a Withings activity row, or a Google Health data point without a `name`.
  The application assigns one key to each such record, not to a batch, and keeps it.

Each result lists its omissions with their element, reason and diagnostic code.
A successful conversion also returns the record and its Bundle.
A workout states a shared activity beside the provider's own type; Oura documents no types, so its text is kept instead.
Native heart rate series are omitted.
A `ConversionError` names the faulty member in `path`: `invalid-payload` is a fault in this record, including its `recordedAt`, `timeZone` or `importKey`, and `invalid-configuration` one that every record would repeat.
The [Grove FHIR notice](GROVE-FHIR-NOTICE.md) covers the identifiers of the providers.

## Validation Rules

The schemas check what a StructureDefinition states structurally:

- cardinality, including the required elements and non-empty arrays;
- choice elements such as `value[x]`, with one property per admitted type and at most one present;
- primitive formats from the release's regular expressions, with a calendar check for dates;
- required bindings to code systems the release enumerates, without codes the code system marks as abstract, such as the item type `question`;
- the `id` pattern on every resource id;
- primitive extensions in `_field` siblings, and `null` placeholders in repeating primitives;
- no properties beyond the ones the release defines;
- the invariants `ele-1`, `ext-1`, `obs-3`, `obs-6`, `per-1` and `qty-3`.

Every other invariant the release states, including those written in FHIRPath against other parts of the resource such as `ref-1`, is listed per path in the exported `UNCHECKED_CONSTRAINTS`.
Required bindings on a Coding or CodeableConcept, and bindings to value sets the release does not enumerate, are listed in `UNCHECKED_BINDINGS`.
`per-1` rejects a Period only when its start lies after its end in every reading: a partial date covers its whole period in any time zone.
Profile rules are out of scope; the official FHIR Validator checks them.
Decimals are JavaScript numbers after `JSON.parse`, so their lexical precision is not preserved.
`STRUCTURAL_SCHEMA_CAPABILITIES` and `STRUCTURAL_SCHEMA_SOURCE` state these limits and the pinned source in code.

## Generation

`scripts/generate-zod-schemas.mjs` writes `src/zod/r4/schemas.generated.ts` and `src/zod/r4/value-sets.generated.ts` from the core package, which it downloads from the FHIR package registry and checks against a pinned SHA-512 digest.

`scripts/generate-modules.mjs` writes the helper modules, the root namespaces and the package.json subpath exports.
A hand-written `src/modules/<name>.custom.ts` adds functions to a module; it may not declare a name the generated part declares.

`scripts/generate-questionnaire-authoring.mjs` writes the authoring data from the Grove FHIR release that `grove-fhir.json` pins by version, source commit and SHA-256 digests.

`scripts/generate-questionnaire-translation.mjs` writes the catalog of translatable texts and the shared cases from the Grove FHIR files that `grove-fhir.json` pins by commit and SHA-256 digests.

`scripts/generate-provider-contract.mjs` writes the exchange protocol constants and the measurements and source rows of the providers from catalogs pinned the same way.

`scripts/generate-time-zones.mjs` writes the time zone names the provider conversions accept from a release of the IANA Time Zone Database, which it checks against a pinned SHA-256 digest.

```sh
pnpm run generate:zod       # rewrite the generated schemas
pnpm run check:zod          # fail if they differ from a fresh generation
pnpm run generate:modules   # rewrite the helper modules and subpath exports
pnpm run check:modules      # fail if they differ from a fresh generation
pnpm run generate:authoring # rewrite the authoring data from the pinned release
pnpm run check:authoring    # fail if it differs from a fresh generation
pnpm run generate:translation # rewrite the translatable texts and shared cases
pnpm run check:translation    # fail if they differ from a fresh generation
pnpm run generate:providers # rewrite the provider contract from the pinned catalogs
pnpm run check:providers    # fail if it differs from a fresh generation
pnpm run generate:time-zones # rewrite the time zone names
pnpm run check:time-zones    # fail if they differ from a fresh generation
```

Generation fails when the release states one of the implemented invariants with an expression other than the one its implementation was written for.

## License

This project is licensed under the MIT License. See [Licenses](https://github.com/SchmiedmayerLab/grove-ts/tree/main/LICENSES) for more information.

## Contributors

This project is developed as part of the Schmiedmayer Lab at Stanford University.
See the repository's [CONTRIBUTORS.md](../../CONTRIBUTORS.md).
