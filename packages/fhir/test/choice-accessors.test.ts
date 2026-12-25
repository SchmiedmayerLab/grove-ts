//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  RELEASES,
  fhirPackage,
  loadDefinitions,
} from "../scripts/generate-zod-schemas.mjs";
import * as root from "../src/index.js";
import { CHOICE_ACCESSORS } from "./choice-accessors.generated.js";

/** One sample value per FHIR primitive type. */
const PRIMITIVE_SAMPLES: Readonly<Record<string, unknown>> = {
  base64Binary: "AAEC",
  boolean: true,
  canonical: "http://example.org/fhir/Questionnaire/sample",
  code: "sample",
  date: "2024-05-17",
  dateTime: "2024-05-17T10:00:00Z",
  decimal: 1.5,
  id: "sample",
  instant: "2024-05-17T10:00:00.000Z",
  integer: 2,
  markdown: "Sample",
  oid: "urn:oid:1.2.3",
  positiveInt: 3,
  string: "sample",
  time: "10:00:00",
  unsignedInt: 0,
  uri: "urn:uuid:7b9c9f8e-0d3c-4c1a-9e4f-2d6a1b3c5e7f",
  url: "https://example.org/sample",
  uuid: "urn:uuid:7b9c9f8e-0d3c-4c1a-9e4f-2d6a1b3c5e7f",
};

/** A complex value: the accessors do not validate, so one minimal object serves every type. */
const COMPLEX_SAMPLE = { id: "sample" };
const ELEMENT = {
  extension: [
    {
      url: "http://hl7.org/fhir/StructureDefinition/data-absent-reason",
      valueCode: "unknown",
    },
  ],
};

type Accessor = (owner: object) => unknown;

const namespaces = root as unknown as Readonly<
  Record<string, Readonly<Record<string, unknown>>>
>;
const namespaceOf = (module: string): string =>
  module
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

describe("generated choice accessors", () => {
  it("covers every choice element the release states", async () => {
    const { structures } = await loadDefinitions(
      await fhirPackage(RELEASES.r4),
    );
    const paths = [...structures.values()].flatMap((structure) => {
      const definition = structure as {
        type?: string;
        kind?: string;
        abstract?: boolean;
        derivation?: string;
        snapshot?: {
          element?: Array<{ path: string; base?: { path?: string } }>;
        };
      };
      if (
        definition.derivation !== "specialization" ||
        definition.abstract === true
      )
        return [];
      if (definition.kind !== "resource" && definition.kind !== "complex-type")
        return [];
      return (definition.snapshot?.element ?? [])
        .filter(
          (element) =>
            element.path.endsWith("[x]") &&
            (element.base?.path ?? element.path).split(".")[0] ===
              definition.type,
        )
        .map((element) => element.path);
    });
    const byPath = (a: string, b: string): number => a.localeCompare(b);
    expect(CHOICE_ACCESSORS.map(({ path }) => path).toSorted(byPath)).toEqual(
      paths.toSorted(byPath),
    );
    expect(paths).toHaveLength(186);
  }, 180_000);

  it("reads only keys the strict schemas define", () => {
    const schemas = root as unknown as Readonly<Record<string, unknown>>;
    let checked = 0;
    for (const { path, alternatives } of CHOICE_ACCESSORS) {
      const owner = path.split(".").slice(0, -1);
      const name = `${(owner[0] ?? "").charAt(0).toLowerCase()}${(owner[0] ?? "").slice(1)}${owner
        .slice(1)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join("")}Schema`;
      const schema = schemas[name] as
        | {
            _zod: {
              def: { getter?: () => { shape?: Record<string, unknown> } };
            };
          }
        | undefined;
      // Backbones the release declares no type for are inline and have no schema of their own.
      const shape = schema?._zod.def.getter?.().shape;
      if (shape === undefined) continue;
      checked += 1;
      for (const { key, primitive } of alternatives) {
        expect(Object.hasOwn(shape, key)).toBe(true);
        if (primitive) expect(Object.hasOwn(shape, `_${key}`)).toBe(true);
      }
    }
    expect(checked).toBeGreaterThan(150);
  });

  describe.each(CHOICE_ACCESSORS)(
    "$path",
    ({ module, accessor, alternatives }) => {
      const read = namespaces[namespaceOf(module)]?.[accessor] as Accessor;

      it("is exported from its namespace", () => {
        expect(typeof read).toBe("function");
      });

      it.each(alternatives)("reads $key", ({ type, key, primitive }) => {
        const value = primitive ? PRIMITIVE_SAMPLES[type] : COMPLEX_SAMPLE;
        expect(value).toBeDefined();
        expect(read({ [key]: value })).toEqual(
          primitive ? { type, value, element: undefined } : { type, value },
        );
        if (primitive) {
          expect(read({ [`_${key}`]: ELEMENT })).toEqual({
            type,
            value: undefined,
            element: ELEMENT,
          });
        }
      });

      it("returns undefined without a value", () => {
        expect(read({})).toBeUndefined();
      });

      it("returns undefined for two alternatives", () => {
        const [first, second] = alternatives;
        if (first === undefined || second === undefined) return;
        expect(
          read({ [first.key]: COMPLEX_SAMPLE, [second.key]: COMPLEX_SAMPLE }),
        ).toBeUndefined();
      });
    },
  );
});
