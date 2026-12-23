//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import * as r4 from "../src/zod/r4/index.js";

const complexExtension = {
  url: "http://example.org/fhir/StructureDefinition/complex",
  extension: [
    { url: "code", valueString: "a" },
    { url: "text", valueString: "b" },
  ],
};

describe.each([["R4", r4]])("%s Extension", (_release, schemas) => {
  it("accepts the relative sub-extension urls of a complex extension", () => {
    expect(schemas.extensionSchema.parse(complexExtension)).toEqual(
      complexExtension,
    );
  });

  it("accepts relative uri values", () => {
    const extension = { url: "local", valueUri: "Patient/123" };
    expect(schemas.extensionSchema.parse(extension)).toEqual(extension);
  });

  it("requires a url", () => {
    expect(
      schemas.extensionSchema.safeParse({ valueString: "a" }).success,
    ).toBe(false);
  });

  it("keeps complex extensions on resources inside a bundle", () => {
    const bundle = {
      resourceType: "Bundle",
      type: "searchset",
      entry: [
        {
          resource: {
            resourceType: "Patient",
            extension: [complexExtension],
          },
        },
      ],
    };
    expect(schemas.bundleSchema.parse(bundle)).toEqual(bundle);
  });
});
