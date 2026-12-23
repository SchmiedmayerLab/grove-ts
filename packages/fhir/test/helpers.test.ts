//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { expectTypeOf } from "expect-type";
import type * as R4 from "fhir/r4.js";
import {
  AllergyIntolerance,
  Annotation,
  Appointment,
  Attachment,
  Bundle,
  CodeableConcept,
  Coding,
  Condition,
  ContactPoint,
  DateTime,
  ExplanationOfBenefit,
  Extension,
  HumanName,
  Identifier,
  Immunization,
  Observation,
  Patient,
  Period,
  QuestionnaireResponse,
  Reference,
  Slot,
  observationSchema,
} from "../src/index.js";

const LOINC = "http://loinc.org";

const observation = observationSchema.parse({
  resourceType: "Observation",
  status: "final",
  code: {
    coding: [{ system: LOINC, code: "29463-7", display: "Body weight" }],
  },
  effectivePeriod: {
    start: "2024-05-17T10:00:00Z",
    end: "2024-05-17T11:00:00Z",
  },
  identifier: [
    { system: "https://example.org/a", value: "1" },
    {
      system: "https://example.org/b",
      value: "2",
      type: { coding: [{ system: "https://example.org/t", code: "MR" }] },
    },
  ],
  note: [
    { text: "First" },
    { text: "Third", authorString: "Someone" },
    { text: "Second" },
  ],
});

describe("helpers on parsed schema output", () => {
  it("accept parsed output and plain @types/fhir values alike", () => {
    expectTypeOf(observation).toExtend<Observation.Observation>();
    expectTypeOf<R4.Observation>().toExtend<Observation.Observation>();
  });

  it("read choice elements through the generated accessors", () => {
    const effective = Observation.effective(observation);
    expect(effective?.type).toBe("Period");
    expect(DateTime.start(effective)?.toISOString()).toBe(
      "2024-05-17T10:00:00.000Z",
    );
    expect(DateTime.end(effective)?.toISOString()).toBe(
      "2024-05-17T11:00:00.000Z",
    );
  });

  it("read codings and concepts", () => {
    expect(CodeableConcept.display(observation.code)).toBe("Body weight");
    expect(CodeableConcept.display({ text: "Weight", coding: [] })).toBe(
      "Weight",
    );
    expect(CodeableConcept.displays([observation.code, {}])).toEqual([
      "Body weight",
    ]);
    expect(CodeableConcept.codes(observation.code, LOINC)).toEqual(["29463-7"]);
    expect(
      CodeableConcept.contains(observation.code, {
        system: LOINC,
        code: "29463-7",
      }),
    ).toBe(true);
    expect(
      CodeableConcept.contains(observation.code, { system: LOINC, code: "x" }),
    ).toBe(false);
    expect(
      Coding.matches(observation.code.coding?.[0], { code: "29463-7" }),
    ).toBe(true);
    expect(Coding.matches(undefined, {})).toBe(false);
    expect(Coding.bySystem(observation.code.coding, LOINC)?.code).toBe(
      "29463-7",
    );
  });

  it("read identifiers", () => {
    expect(
      Identifier.bySystem(observation, "https://example.org/b")?.value,
    ).toBe("2");
    expect(
      Identifier.allBySystem(observation, "https://example.org/a"),
    ).toHaveLength(1);
    expect(Identifier.byType(observation, { code: "MR" })?.value).toBe("2");
    expect(Identifier.allByType(observation, { code: "X" })).toEqual([]);
  });

  it("read annotations", () => {
    expect(Annotation.texts(observation.note)).toEqual([
      "First",
      "Third",
      "Second",
    ]);
    expect(Annotation.author(observation.note?.[1] ?? { text: "" })).toEqual({
      type: "string",
      value: "Someone",
      element: undefined,
    });
  });
});

describe("Extension", () => {
  const owner = {
    extension: [
      { url: "https://example.org/a", valueString: "1" },
      { url: "https://example.org/a", valueString: "2" },
    ],
  };
  it("finds extensions by url and reads their value", () => {
    expect(Extension.byUrl(owner, "https://example.org/a")?.valueString).toBe(
      "1",
    );
    expect(Extension.allByUrl(owner, "https://example.org/a")).toHaveLength(2);
    expect(Extension.byUrl(undefined, "x")).toBeUndefined();
    expect(Extension.value(owner.extension[0] ?? { url: "" })?.value).toBe("1");
  });
});

describe("HumanName", () => {
  const name = {
    prefix: ["Dr."],
    given: ["Jane", null, ""],
    family: "Doe",
    suffix: ["PhD"],
  };
  it("formats names and skips null slots", () => {
    expect(HumanName.parts(name).given).toEqual(["Jane"]);
    expect(HumanName.format(name)).toBe("Jane Doe");
    expect(
      HumanName.format(name, { order: "family-given", affixes: true }),
    ).toBe("Dr. Doe, Jane PhD");
    expect(HumanName.format({ text: "J. Doe" })).toBe("J. Doe");
  });
  it("prefers the official name", () => {
    expect(
      HumanName.preferred([
        { use: "nickname" },
        { use: "official", family: "Doe" },
      ])?.family,
    ).toBe("Doe");
    expect(HumanName.preferred([{ family: "First" }])?.family).toBe("First");
    expect(HumanName.preferred(undefined)).toBeUndefined();
  });
});

describe("ContactPoint", () => {
  const telecom = [
    { system: "phone", use: "home", value: "1", rank: 2 },
    { system: "phone", use: "mobile", value: "2", rank: 1 },
    { system: "email", value: "a@example.org" },
  ] as const;
  it("orders by rank and filters by use", () => {
    expect(ContactPoint.bySystem(telecom, "phone")?.value).toBe("2");
    expect(
      ContactPoint.bySystem(telecom, "phone", { use: "home" })?.value,
    ).toBe("1");
    expect(ContactPoint.allBySystem(telecom, "email")).toHaveLength(1);
    expect(ContactPoint.allBySystem(undefined, "fax")).toEqual([]);
  });
});

describe("DateTime and Period", () => {
  it("reads dates as local calendar days and timestamps as instants", () => {
    const birth = DateTime.toDate("2000-05-17");
    expect([
      birth?.getFullYear(),
      birth?.getMonth(),
      birth?.getDate(),
      birth?.getHours(),
    ]).toEqual([2000, 4, 17, 0]);
    expect(DateTime.toDate("2024")?.getMonth()).toBe(0);
    expect(DateTime.toDate("2024-02-30")).toBeUndefined();
    expect(DateTime.toDate("not a date")).toBeUndefined();
    expect(DateTime.toDate(undefined)).toBeUndefined();
    expect(DateTime.toDate("2024-05-17T10:00:00+02:00")?.toISOString()).toBe(
      "2024-05-17T08:00:00.000Z",
    );
    const endOfMay = DateTime.end({ type: "date", value: "2024-05" });
    expect([
      endOfMay?.getMonth(),
      endOfMay?.getDate(),
      endOfMay?.getHours(),
    ]).toEqual([4, 31, 23]);
    expect(DateTime.start({ type: "Timing", value: {} })).toBeUndefined();
    expect(DateTime.start(undefined)).toBeUndefined();
  });

  it("checks activity, overlap and duration", () => {
    const period = {
      start: "2024-05-17T10:00:00Z",
      end: "2024-05-17T11:00:00Z",
    };
    expect(Period.isActive(period, new Date("2024-05-17T10:30:00Z"))).toBe(
      true,
    );
    expect(Period.isActive(period, new Date("2024-05-17T12:00:00Z"))).toBe(
      false,
    );
    expect(
      Period.isActive(
        { start: "2024-05-17T10:00:00Z" },
        new Date("2030-01-01T00:00:00Z"),
      ),
    ).toBe(true);
    // No period, or no side, is unbounded, as in 0.1.
    expect(Period.isActive(undefined)).toBe(true);
    expect(Period.isActive({})).toBe(true);
    expect(Period.isActive({ start: "not a date" })).toBe(false);
    expect(Period.overlaps(period, { start: "2024-05-17T10:59:00Z" })).toBe(
      true,
    );
    expect(Period.overlaps(period, { end: "2024-05-17T09:00:00Z" })).toBe(
      false,
    );
    // An absent period overlaps nothing, as in 0.1; an empty one is unbounded.
    expect(Period.overlaps(period, undefined)).toBe(false);
    expect(Period.overlaps(undefined, period)).toBe(false);
    expect(Period.overlaps(period, {})).toBe(true);
    expect(Period.overlaps(period, { end: "garbage" })).toBe(false);
    expect(Period.duration(period)).toBe(3_600_000);
    expect(Period.duration({ start: "2024-05-17T10:00:00Z" })).toBeUndefined();
    expect(Period.start(undefined)).toBeUndefined();
    expect(Period.end(period)?.toISOString()).toBe("2024-05-17T11:00:00.000Z");
  });
});

describe("Reference and Bundle", () => {
  const patient = { resourceType: "Patient", id: "p1" } as const;
  const bundle = {
    resourceType: "Bundle",
    type: "collection",
    entry: [
      {
        fullUrl: "urn:uuid:7b9c9f8e-0d3c-4c1a-9e4f-2d6a1b3c5e7f",
        resource: { resourceType: "Patient", id: "p2" },
      },
      { fullUrl: "https://example.org/fhir/Patient/p1", resource: patient },
      {
        resource: {
          resourceType: "Observation",
          id: "o1",
          status: "final",
          code: {},
        },
      },
    ],
  } as const;

  it("builds and reads references", () => {
    expect(Reference.to(patient, "Jane")).toEqual({
      reference: "Patient/p1",
      display: "Jane",
    });
    expect(Reference.to({ resourceType: "Patient" })).toBeUndefined();
    expect(
      Reference.type({
        reference: "https://example.org/fhir/Patient/p1/_history/2",
      }),
    ).toBe("Patient");
    expect(Reference.type({ type: "Device" })).toBe("Device");
    expect(Reference.type(undefined)).toBeUndefined();
    expect(Reference.isTo({ reference: "Patient/p1" }, patient)).toBe(true);
    expect(Reference.isTo({ reference: "Patient/p2" }, patient)).toBe(false);
    expect(
      Reference.contained({ contained: [patient] }, { reference: "#p1" }),
    ).toBe(patient);
    expect(
      Reference.contained({ contained: [patient] }, { reference: "#" }),
    ).toBeUndefined();
  });

  it("resolves references by fullUrl, urn:uuid and type and id", () => {
    expect(
      Bundle.resolve(bundle, {
        reference: "urn:uuid:7b9c9f8e-0d3c-4c1a-9e4f-2d6a1b3c5e7f",
      })?.id,
    ).toBe("p2");
    expect(Bundle.resolve(bundle, { reference: "Patient/p1" })?.id).toBe("p1");
    expect(
      Bundle.resolve(bundle, { reference: "Patient/none" }),
    ).toBeUndefined();
    expect(Bundle.resolve(bundle, undefined)).toBeUndefined();
    expect(
      Bundle.resources(bundle, "Patient").map((resource) => resource.id),
    ).toEqual(["p2", "p1"]);
  });
});

describe("Attachment", () => {
  it("round-trips inline data", () => {
    const attachment = Attachment.withData(
      new Uint8Array([0, 1, 2, 255]),
      "application/octet-stream",
    );
    expect(attachment).toEqual({
      contentType: "application/octet-stream",
      data: "AAEC/w==",
      size: 4,
    });
    expect([...(Attachment.data(attachment) ?? [])]).toEqual([0, 1, 2, 255]);
    expect(Attachment.data({ data: "not base64!" })).toBeUndefined();
    expect(Attachment.data(undefined)).toBeUndefined();
  });
});

describe("resource functions", () => {
  it("computes a patient's age on calendar days", () => {
    const patient = {
      resourceType: "Patient",
      birthDate: "2000-05-17",
    } as const;
    expect(Patient.ageInYears(patient, new Date(2024, 4, 16))).toBe(23);
    expect(Patient.ageInYears(patient, new Date(2024, 4, 17))).toBe(24);
    expect(Patient.ageInYears(patient, new Date(2000, 4, 17, 10))).toBe(0);
    expect(Patient.ageInYears({ resourceType: "Patient" })).toBeUndefined();
    expect(Patient.ageInYears(patient, new Date(1990, 0, 1))).toBeUndefined();
    expect(
      Patient.isDeceased({ resourceType: "Patient", deceasedDateTime: "2020" }),
    ).toBe(true);
    expect(
      Patient.isDeceased({ resourceType: "Patient", deceasedBoolean: false }),
    ).toBe(false);
  });

  it("reads immunization expiry and appointment times", () => {
    const immunization = {
      resourceType: "Immunization",
      status: "completed",
      vaccineCode: {},
      patient: {},
      occurrenceString: "2020",
      expirationDate: "2024-05-17",
    } as const;
    expect(
      Immunization.isExpired(immunization, new Date(2024, 4, 17, 12)),
    ).toBe(false);
    expect(Immunization.isExpired(immunization, new Date(2024, 4, 18))).toBe(
      true,
    );
    const appointment = {
      resourceType: "Appointment",
      status: "booked",
      participant: [],
      start: "2024-05-17T10:00:00Z",
      end: "2024-05-17T11:00:00Z",
    } as const;
    expect(
      Appointment.isPast(appointment, new Date("2024-05-17T12:00:00Z")),
    ).toBe(true);
    expect(
      Appointment.isUpcoming(appointment, new Date("2024-05-17T09:00:00Z")),
    ).toBe(true);
  });

  it("reads condition status by clinicalStatus and verificationStatus", () => {
    const clinical = (code: string) => ({
      coding: [
        {
          system: "http://terminology.hl7.org/CodeSystem/condition-clinical",
          code,
        },
      ],
    });
    const base = { resourceType: "Condition", subject: {} } as const;
    expect(
      Condition.isActive({ ...base, clinicalStatus: clinical("relapse") }),
    ).toBe(true);
    expect(
      Condition.isActive({ ...base, clinicalStatus: clinical("resolved") }),
    ).toBe(false);
    expect(Condition.isActive(base)).toBeUndefined();
    expect(
      Condition.isConfirmed({
        ...base,
        verificationStatus: {
          coding: [
            {
              system:
                "http://terminology.hl7.org/CodeSystem/condition-ver-status",
              code: "confirmed",
            },
          ],
        },
      }),
    ).toBe(true);
  });

  it("finds questionnaire response items by linkId path", () => {
    const response = {
      resourceType: "QuestionnaireResponse",
      status: "completed",
      item: [
        {
          linkId: "group",
          item: [
            {
              linkId: "q",
              answer: [{ valueBoolean: true, item: [{ linkId: "follow-up" }] }],
            },
          ],
        },
        { linkId: "repeat" },
        { linkId: "repeat" },
      ],
    } as const;
    expect(QuestionnaireResponse.item(response, ["group", "q"])?.linkId).toBe(
      "q",
    );
    expect(
      QuestionnaireResponse.item(response, ["group", "q", "follow-up"])?.linkId,
    ).toBe("follow-up");
    expect(QuestionnaireResponse.items(response, ["repeat"])).toHaveLength(2);
    expect(QuestionnaireResponse.item(response, ["repeat"])).toBeUndefined();
    expect(QuestionnaireResponse.items(response, [])).toEqual([]);
    expect(QuestionnaireResponse.leafItem(response, "follow-up")?.linkId).toBe(
      "follow-up",
    );
    expect(QuestionnaireResponse.leafItems(response, "repeat")).toHaveLength(2);
    expect(QuestionnaireResponse.leafItem(response, "q")).toBeUndefined();
  });

  it("reads explanation of benefit totals", () => {
    const explanation = {
      resourceType: "ExplanationOfBenefit",
      total: [
        {
          category: { coding: [{ code: "submitted" }] },
          amount: { value: 10 },
        },
      ],
    } as unknown as R4.ExplanationOfBenefit;
    expect(ExplanationOfBenefit.totalByCategory(explanation, "submitted")).toBe(
      10,
    );
    expect(
      ExplanationOfBenefit.totalByCategory(explanation, "benefit"),
    ).toBeUndefined();
  });
});

describe("review findings", () => {
  it("never matches with an empty filter", () => {
    const concept = { coding: [{ system: "https://example.org", code: "a" }] };
    expect(Coding.matches(concept.coding[0], {})).toBe(false);
    expect(CodeableConcept.contains(concept, {})).toBe(false);
    expect(
      Identifier.byType({ identifier: [{ type: concept }] }, {}),
    ).toBeUndefined();
  });

  it("resolves absolute references by fullUrl only and relative ones by type and id", () => {
    const bundle = {
      resourceType: "Bundle",
      type: "collection",
      entry: [{ resource: { resourceType: "Patient", id: "p1" } }],
    } as const;
    expect(
      Bundle.resolve(bundle, {
        reference: "https://other.example/fhir/Patient/p1",
      }),
    ).toBeUndefined();
    expect(Bundle.resolve(bundle, { reference: "Patient/p1" })?.id).toBe("p1");
    const absolute = {
      resourceType: "Bundle",
      type: "collection",
      entry: [
        {
          fullUrl: "https://example.org/fhir/Patient/p1",
          resource: { resourceType: "Patient", id: "p1" },
        },
      ],
    } as const;
    expect(
      Bundle.resolve(absolute, {
        reference: "https://example.org/fhir/Patient/p1/_history/3",
      })?.id,
    ).toBe("p1");
    expect(DateTime.span("2024-05")?.end.getDate()).toBe(31);
    expect(
      Reference.isAbsolute("urn:uuid:7b9c9f8e-0d3c-4c1a-9e4f-2d6a1b3c5e7f"),
    ).toBe(true);
    expect(Reference.isAbsolute("Patient/p1")).toBe(false);
  });

  it("lists contained resources by type", () => {
    const resource = {
      contained: [
        { resourceType: "Patient", id: "a" },
        { resourceType: "Practitioner", id: "b" },
      ],
    };
    expect(
      Reference.containedByType(resource, "Practitioner").map(
        (entry) => entry.id,
      ),
    ).toEqual(["b"]);
    expect(Reference.containedByType({}, "Patient")).toEqual([]);
  });

  it("does not throw on partial data", () => {
    const partial = {
      resourceType: "ExplanationOfBenefit",
      total: [{}, { category: { coding: [{ code: "submitted" }] } }],
    } as unknown as R4.ExplanationOfBenefit;
    expect(
      ExplanationOfBenefit.totalByCategory(partial, "submitted"),
    ).toBeUndefined();
  });

  it("reads deceased patients, partial birth dates and old names", () => {
    expect(
      Patient.isDeceased({
        resourceType: "Patient",
        _deceasedDateTime: {
          extension: [{ url: "https://example.org", valueString: "x" }],
        },
      }),
    ).toBe(true);
    const yearOnly = { resourceType: "Patient", birthDate: "2000" } as const;
    expect(Patient.ageInYears(yearOnly, new Date(2024, 5, 1))).toBe(23);
    expect(Patient.ageInYears(yearOnly, new Date(2025, 0, 1))).toBe(24);
    expect(
      HumanName.preferred([{ use: "old", family: "Old" }, { family: "New" }])
        ?.family,
    ).toBe("New");
    expect(
      HumanName.format({ prefix: ["Dr."] }, { affixes: true }),
    ).toBeUndefined();
  });

  it("prefers a contact point of the requested use and falls back to the system's best", () => {
    const telecom = [{ system: "phone", use: "home", value: "1" }] as const;
    expect(
      ContactPoint.bySystem(telecom, "phone", { use: "work" })?.value,
    ).toBe("1");
    expect(ContactPoint.allBySystem(telecom, "phone", { use: "work" })).toEqual(
      [],
    );
  });

  it("reads dates before year 100 and leap seconds", () => {
    expect(DateTime.toDate("0050-03-01")?.getFullYear()).toBe(50);
    expect(DateTime.toDate("2016-12-31T23:59:60Z")?.toISOString()).toBe(
      "2016-12-31T23:59:59.999Z",
    );
  });

  it("measures date periods through their end and rejects reversed or malformed ones", () => {
    const day = Period.duration({ start: "2024-05-17", end: "2024-05-17" });
    expect(day).toBe(24 * 3_600_000 - 1);
    expect(
      Period.duration({
        start: "2024-05-18T00:00:00Z",
        end: "2024-05-17T00:00:00Z",
      }),
    ).toBeUndefined();
    expect(
      Period.duration({ start: "garbage", end: "2024-05-17" }),
    ).toBeUndefined();
  });

  it("returns undefined for uninterpretable statuses", () => {
    const base = { resourceType: "Condition", subject: {} } as const;
    expect(
      Condition.isActive({ ...base, clinicalStatus: { text: "active" } }),
    ).toBeUndefined();
    expect(Condition.isConfirmed(base)).toBeUndefined();
    const allergy = {
      resourceType: "AllergyIntolerance",
      patient: {},
    } as const;
    const status = (system: string, code: string) => ({
      coding: [
        { system: `http://terminology.hl7.org/CodeSystem/${system}`, code },
      ],
    });
    expect(
      AllergyIntolerance.isActive({
        ...allergy,
        clinicalStatus: status("allergyintolerance-clinical", "active"),
      }),
    ).toBe(true);
    expect(
      AllergyIntolerance.isActive({
        ...allergy,
        clinicalStatus: status("condition-clinical", "active"),
      }),
    ).toBeUndefined();
    expect(
      AllergyIntolerance.isConfirmed({
        ...allergy,
        verificationStatus: status(
          "allergyintolerance-verification",
          "unconfirmed",
        ),
      }),
    ).toBe(false);
  });

  it("reads past slots", () => {
    const slot = {
      resourceType: "Slot",
      schedule: {},
      status: "free",
      start: "2024-05-17T10:00:00Z",
      end: "2024-05-17T11:00:00Z",
    } as const;
    expect(Slot.isPast(slot, new Date("2024-05-17T12:00:00Z"))).toBe(true);
    expect(Slot.isPast(slot, new Date("2024-05-17T10:30:00Z"))).toBe(false);
  });

  it("finds response items by linkId at any depth", () => {
    const response = {
      resourceType: "QuestionnaireResponse",
      status: "completed",
      item: [
        {
          linkId: "group",
          item: [
            {
              linkId: "q",
              answer: [{ valueBoolean: true, item: [{ linkId: "q" }] }],
            },
          ],
        },
      ],
    } as const;
    expect(QuestionnaireResponse.items(response, "q")).toHaveLength(2);
    expect(QuestionnaireResponse.item(response, "group")?.linkId).toBe("group");
  });

  it("treats null choice values as absent", () => {
    expect(
      Observation.effective({
        resourceType: "Observation",
        status: "final",
        code: {},
        effectiveDateTime: null,
      } as unknown as R4.Observation),
    ).toBeUndefined();
  });
});
