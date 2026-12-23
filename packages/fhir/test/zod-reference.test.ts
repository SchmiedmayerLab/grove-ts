//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import * as r4 from "../src/zod/r4/index.js";

const observation = (subject: unknown) => ({
  resourceType: "Observation",
  status: "final",
  code: { text: "Body weight" },
  subject,
});

describe.each([["R4", r4]])("%s Reference", (_release, schemas) => {
  it("accepts a reference that states only its type", () => {
    expect(
      schemas.observationSchema.safeParse(observation({ type: "Patient" }))
        .success,
    ).toBe(true);
  });

  it("accepts a reference that carries only an extension", () => {
    const subject = {
      extension: [
        {
          url: "http://hl7.org/fhir/StructureDefinition/data-absent-reason",
          valueCode: "unknown",
        },
      ],
    };
    expect(
      schemas.observationSchema.safeParse(observation(subject)).success,
    ).toBe(true);
  });

  it("does not check ref-1 and reports it as unchecked", () => {
    // ref-1 resolves a local reference against %rootResource.contained, which the schema of one
    // Reference cannot see. A dangling local reference therefore passes.
    expect(
      schemas.observationSchema.safeParse(observation({ reference: "#p1" }))
        .success,
    ).toBe(true);
    expect(schemas.UNCHECKED_CONSTRAINTS.Reference).toContain("ref-1");
  });
});
