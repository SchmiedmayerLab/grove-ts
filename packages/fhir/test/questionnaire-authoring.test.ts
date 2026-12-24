//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { expectTypeOf } from "expect-type";
import {
  type QuestionnaireMeasurement,
  questionnaireAuthoringData as data,
} from "../src/questionnaire-authoring/index.js";
import {
  questionnaireAuthoringDataSchema,
  questionnaireMeasurementSchema,
} from "../src/questionnaire-authoring/schemas.js";

const LOINC = "http://loinc.org";
const UCUM = "http://unitsofmeasure.org";

const measurement = (id: string): QuestionnaireMeasurement => {
  const found = data.measurements.find((entry) => entry.id === id);
  if (found === undefined) throw new Error(`No measurement ${id}.`);
  return found;
};

describe("Questionnaire authoring data", () => {
  it("conforms to its schema", () => {
    expect(questionnaireAuthoringDataSchema.parse(data)).toEqual(data);
  });

  it("requires the fields each value kind has and refuses the others", () => {
    const weight = measurement("body-weight");
    if (weight.valueKind !== "quantity") throw new Error("Not a quantity.");
    const { quantity, ...withoutQuantity } = weight;
    const mucus = measurement("cervical-mucus-quality");
    const accepts = (value: unknown) =>
      questionnaireMeasurementSchema.safeParse(value).success;
    expect(accepts(weight)).toBe(true);
    expect(accepts(withoutQuantity)).toBe(false);
    expect(accepts(mucus)).toBe(true);
    expect(accepts({ ...mucus, valueSet: undefined })).toBe(false);
    expect(accepts({ ...mucus, resultCodes: undefined })).toBe(false);
    expect(accepts(measurement("blood-pressure"))).toBe(true);
    expect(accepts({ ...measurement("blood-pressure"), components: [] })).toBe(
      false,
    );
    expect(accepts({ ...weight, valueKind: "codeableConcept" })).toBe(false);
    expect(accepts({ ...weight, valueKind: "components" })).toBe(false);
    expect(accepts({ ...mucus, quantity })).toBe(false);
  });

  it("names the profiles and the subject type of the guide", () => {
    expect(data.packages.questionnaire.version).toBe("0.10.0");
    expect(data.profiles).toEqual({
      questionnaire:
        "https://grovealliance.org/fhir/questionnaire/StructureDefinition/grove-questionnaire",
      questionnaireResponse:
        "https://grovealliance.org/fhir/questionnaire/StructureDefinition/grove-questionnaire-response",
    });
    expect(data.questionnaireSubjectType).toBe("Patient");
  });

  it("describes a quantity measurement with its unit", () => {
    expect(measurement("body-weight")).toMatchObject({
      code: { system: LOINC, code: "29463-7" },
      category: { code: "vital-signs" },
      valueKind: "quantity",
      quantity: {
        system: UCUM,
        code: "kg",
        unit: "kg",
        authoringDisplay: "kg",
      },
      components: [],
    });
    // The Home Vitals example has no unitOption for centimeters.
    expect(measurement("body-height")).toMatchObject({
      quantity: { system: UCUM, code: "cm", unit: "cm" },
    });
    expect(measurement("body-height")).not.toHaveProperty(
      "quantity.authoringDisplay",
    );
  });

  it("describes a panel by its components", () => {
    const quantity = {
      system: UCUM,
      code: "mm[Hg]",
      unit: "mmHg",
      authoringDisplay: "mm[Hg]",
    };
    const panel = measurement("blood-pressure");
    expect(panel.valueKind).toBe("components");
    expect(panel.components).toEqual([
      {
        id: "systolic",
        code: { system: LOINC, code: "8480-6" },
        cardinality: "1..1",
        quantity,
      },
      {
        id: "diastolic",
        code: { system: LOINC, code: "8462-4" },
        cardinality: "1..1",
        quantity,
      },
    ]);
  });

  it("describes coded results with their value set", () => {
    const mucus = measurement("cervical-mucus-quality");
    if (mucus.valueKind !== "codeableConcept") throw new Error("Not coded.");
    expectTypeOf(mucus.valueSet).toEqualTypeOf<string>();
    expect(mucus.resultCodes.map(({ code }) => code)).toContain("egg-white");
    expect(mucus.components[0]).toMatchObject({
      id: "sensation",
      cardinality: "0..1",
      valueSet:
        "https://grovealliance.org/fhir/mobile/ValueSet/grove-cervical-mucus-sensation",
    });
  });

  it("offers exactly the measurements the guide supports in Questionnaires", () => {
    expect(data.measurements.map(({ id }) => id)).toEqual(
      data.coverage
        .filter(({ status }) => status === "supported")
        .map(({ id }) => id),
    );
    expect(new Set(data.coverage.map(({ id }) => id)).size).toBe(
      data.coverage.length,
    );
    expect(data.coverage).toContainEqual({
      id: "apple-move-time",
      status: "platform-exclusive",
    });
  });

  it("lists the profile's own and inherited extension slices", () => {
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
    expect(data.extensions).toContainEqual(
      expect.objectContaining({
        path: "Questionnaire.item.extension",
        name: "hidden",
        url: "http://hl7.org/fhir/StructureDefinition/questionnaire-hidden",
      }),
    );
  });
});
