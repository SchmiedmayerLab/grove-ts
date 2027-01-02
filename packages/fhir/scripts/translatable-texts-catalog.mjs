//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

const SCHEMA =
  "https://grovealliance.org/fhir/catalog/schemas/questionnaire-translatable-texts.schema.json";
const MEMBERS = [
  "$schema",
  "schemaVersion",
  "fhirVersion",
  "version",
  "description",
  "translationExtension",
  "skippedItems",
  "texts",
];
const STEPS = new Set([
  "extension",
  "contained",
  "resolve",
  "repeat",
  "unless",
  "unlessSystem",
]);
const RESOLVED = new Set(["answerValueSet", "valueCanonical"]);

const requireMembers = (value, members, name) => {
  const actual = Object.keys(value).sort().join(", ");
  const expected = [...members].sort().join(", ");
  if (actual !== expected) {
    throw new Error(`${name} has the members ${actual}, not ${expected}.`);
  }
};

const requireValue = (actual, expected, name) => {
  if (actual !== expected) {
    throw new Error(
      `${name} is ${JSON.stringify(actual)}, not ${JSON.stringify(expected)}.`,
    );
  }
};

const isKnownStep = (step) => {
  if (typeof step === "string") return true;
  const [[key, value] = [], ...others] = Object.entries(step ?? {});
  return (
    others.length === 0 &&
    STEPS.has(key) &&
    typeof value === "string" &&
    (key !== "resolve" || RESOLVED.has(value))
  );
};

/** Throws unless the catalog states only what the functions of this package apply. */
export const requireKnownCatalog = (catalog, version) => {
  requireMembers(catalog, MEMBERS, "The catalog");
  requireValue(catalog.$schema, SCHEMA, "$schema");
  requireValue(catalog.schemaVersion, 0, "schemaVersion");
  requireValue(catalog.fhirVersion, "4.0.1", "fhirVersion");
  requireValue(catalog.version, version, "version");
  requireValue(
    catalog.translationExtension,
    "http://hl7.org/fhir/StructureDefinition/translation",
    "translationExtension",
  );
  for (const skipped of catalog.skippedItems) {
    requireMembers(skipped, ["extension", "valueBoolean"], "A skipped item");
  }
  for (const text of catalog.texts) {
    requireMembers(text, ["id", "path"], `The text ${text.id}`);
    const unknown = text.path.find((step) => !isKnownStep(step));
    if (unknown !== undefined) {
      throw new Error(
        `The text ${text.id} has the unknown step ${JSON.stringify(unknown)}.`,
      );
    }
    if (typeof text.path.at(-1) !== "string") {
      throw new Error(
        `The path of ${text.id} does not end in a string member.`,
      );
    }
  }
};
