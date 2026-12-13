//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { questionnaireAuthoringData } from "../src/questionnaire-authoring.js";

const data = questionnaireAuthoringData;
const mobileProfileRoot =
  "https://grovealliance.org/fhir/mobile/StructureDefinition";
// eslint-disable-next-line sonarjs/no-clear-text-protocols -- FHIR code system identifier.
const loinc = "http://loinc.org";
const ucum = "http://unitsofmeasure.org";
const category = {
  // eslint-disable-next-line sonarjs/no-clear-text-protocols -- FHIR code system identifier.
  system: "http://terminology.hl7.org/CodeSystem/observation-category",
  code: "vital-signs",
  display: "Vital Signs",
};

test("matches the Grove Home Vitals questionnaire and extracted weight and blood pressure", () => {
  const weight = data.measurements.find(({ id }) => id === "body-weight");
  const pressure = data.measurements.find(({ id }) => id === "blood-pressure");

  expect(data.profiles).toEqual({
    questionnaire:
      "https://grovealliance.org/fhir/questionnaire/StructureDefinition/grove-questionnaire",
    questionnaireResponse:
      "https://grovealliance.org/fhir/questionnaire/StructureDefinition/grove-questionnaire-response",
  });
  expect(data.questionnaireSubjectType).toBe("Patient");
  expect(weight).toMatchObject({
    profile: `${mobileProfileRoot}/grove-mobile-body-weight`,
    code: { system: loinc, code: "29463-7" },
    category,
    valueKind: "quantity",
    quantity: { system: ucum, code: "kg", unit: "kg", authoringDisplay: "kg" },
    components: [],
  });
  expect(pressure).toMatchObject({
    profile: `${mobileProfileRoot}/grove-mobile-blood-pressure`,
    code: { system: loinc, code: "85354-9" },
    category,
    valueKind: "components",
  });
  expect(pressure?.quantity).toBeUndefined();
  expect(pressure?.components).toEqual([
    {
      id: "systolic",
      code: { system: loinc, code: "8480-6" },
      cardinality: "1..1",
      quantity: {
        system: ucum,
        code: "mm[Hg]",
        unit: "mmHg",
        authoringDisplay: "mm[Hg]",
      },
    },
    {
      id: "diastolic",
      code: { system: loinc, code: "8462-4" },
      cardinality: "1..1",
      quantity: {
        system: ucum,
        code: "mm[Hg]",
        unit: "mmHg",
        authoringDisplay: "mm[Hg]",
      },
    },
  ]);
});

test("keeps unsupported coverage visible without offering it as a measurement template", () => {
  expect(data.coverage).toContainEqual({
    id: "active-energy",
    status: "deferred",
  });
  expect(data.coverage).toContainEqual({
    id: "apple-move-time",
    status: "platform-exclusive",
  });
  expect(data.measurements.map(({ id }) => id)).toEqual(
    data.coverage
      .filter(({ status }) => status === "supported")
      .map(({ id }) => id),
  );
  expect(new Set(data.coverage.map(({ id }) => id)).size).toBe(
    data.coverage.length,
  );
});

test("preserves coded results and versioned Questionnaire extension references", () => {
  const mucus = data.measurements.find(
    ({ id }) => id === "cervical-mucus-quality",
  );
  expect(mucus).toMatchObject({ valueKind: "codeableConcept" });
  expect(mucus?.components[0]).toMatchObject({
    id: "sensation",
    cardinality: "0..1",
    valueSet:
      "https://grovealliance.org/fhir/mobile/ValueSet/grove-cervical-mucus-sensation",
  });
  expect(mucus?.components[0]?.resultCodes).toContainEqual({
    system:
      "https://grovealliance.org/fhir/mobile/CodeSystem/grove-cervical-mucus-sensation",
    code: "light",
    display: "Light",
  });
  expect(data.extensions).toContainEqual({
    path: "Questionnaire.item.extension",
    name: "unitOption",
    url: "http://hl7.org/fhir/StructureDefinition/questionnaire-unitOption",
    version: "5.4.0",
    min: 0,
    max: "*",
  });
});

test("includes the required version algorithm slice and its fixed Coding", () => {
  expect(
    data.extensions.filter(({ name }) => name === "versionAlgorithm"),
  ).toEqual([
    {
      path: "Questionnaire.extension",
      name: "versionAlgorithm",
      url: "http://hl7.org/fhir/StructureDefinition/artifact-versionAlgorithm",
      version: "5.3.0-ballot-tc1",
      min: 1,
      max: "1",
      fixedValueCoding: {
        system: "http://hl7.org/fhir/version-algorithm",
        code: "semver",
      },
    },
  ]);
});

test("leaves authoring display absent when Home Vitals supplies no matching unitOption", () => {
  const height = data.measurements.find(({ id }) => id === "body-height");
  expect(height?.quantity).toEqual({ system: ucum, code: "cm", unit: "cm" });
  expect(height?.quantity?.authoringDisplay).toBeUndefined();
});

test("freezes the shared data, including nested structures", () => {
  expect(Object.isFrozen(data)).toBe(true);
  expect(Object.isFrozen(data.packages.mobile)).toBe(true);
  expect(Object.isFrozen(data.measurements)).toBe(true);
  const pressure = data.measurements.find(({ id }) => id === "blood-pressure");
  expect(pressure?.components[0]?.quantity).toBeDefined();
  expect(Object.isFrozen(pressure?.components[0]?.quantity)).toBe(true);
});
