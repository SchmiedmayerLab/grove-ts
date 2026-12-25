//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import fixtures from "../fixtures/questionnaire-translation-cases.json" with { type: "json" };
import groveFhir from "../grove-fhir.json" with { type: "json" };
import { requireKnownCatalog } from "../scripts/translatable-texts-catalog.mjs";
import {
  questionnaireLanguages,
  questionnaireTranslatableTexts,
  textTranslation,
  translatableTexts,
  untranslatedTexts,
} from "../src/questionnaire-translation/index.js";

const lower = (tags: readonly string[]) => tags.map((tag) => tag.toLowerCase());

describe.each(fixtures.cases)("$name", (testCase) => {
  test("finds the listed texts", () => {
    expect(
      new Set(
        translatableTexts(testCase.questionnaire).map(({ path, source }) =>
          JSON.stringify({ path, source }),
        ),
      ),
    ).toEqual(new Set(testCase.texts.map((text) => JSON.stringify(text))));
  });

  test("offers the languages", () => {
    expect(lower(questionnaireLanguages(testCase.questionnaire))).toEqual(
      lower(testCase.languages),
    );
  });

  const untranslated: Record<string, string[] | undefined> =
    testCase.untranslated;
  test.each(Object.entries(untranslated))(
    "reports the texts without a %s translation",
    (language, paths) => {
      expect(
        new Set(untranslatedTexts(testCase.questionnaire, language)),
      ).toEqual(new Set(paths ?? []));
    },
  );
});

test("finds a case for every kind of text", () => {
  const found = new Set(
    fixtures.cases.flatMap((testCase) =>
      translatableTexts(testCase.questionnaire).map(({ id }) => id),
    ),
  );
  expect(found).toEqual(
    new Set(questionnaireTranslatableTexts.texts.map(({ id }) => id)),
  );
});

const translationUrl = "http://hl7.org/fhir/StructureDefinition/translation";
const translation = (
  language: string,
  content: string,
  url = translationUrl,
) => ({
  url,
  extension: [
    { url: "lang", valueCode: language },
    { url: "content", valueString: content },
  ],
});

test("reads a translation without regard to case", () => {
  const holder = {
    text: "Hello",
    _text: { extension: [translation("de-DE", "Hallo")] },
  };
  expect(textTranslation(holder, "text", "DE-de")).toBe("Hallo");
  expect(textTranslation(holder, "text", "fr")).toBeUndefined();
});

test("sorts the languages after the base language", () => {
  const questionnaire = {
    language: "en",
    title: "Sleep",
    _title: {
      extension: [
        translation("fr", "Sommeil"),
        translation("ES", "Sueño"),
        translation("de", "Schlaf"),
      ],
    },
  };
  expect(questionnaireLanguages(questionnaire)).toEqual([
    "en",
    "de",
    "ES",
    "fr",
  ]);
});

test("decides by the first translation of a language", () => {
  const questionnaire = {
    title: "Sleep",
    _title: { extension: [translation("de", ""), translation("de", "Schlaf")] },
  };
  expect(questionnaireLanguages(questionnaire)).toEqual([]);
  expect(untranslatedTexts(questionnaire, "de")).toEqual([
    "Questionnaire.title",
  ]);
});

test("reads only the translation extension", () => {
  const questionnaire = {
    title: "Sleep",
    _title: {
      extension: [translation("de", "Schlaf", "https://example.org/other")],
    },
  };
  expect(questionnaireLanguages(questionnaire)).toEqual([]);
});

const contained = (resource: object, items = 1) => ({
  contained: [null, { resourceType: "ValueSet", id: "answers", ...resource }],
  item: Array.from({ length: items }, () => ({ answerValueSet: "#answers" })),
});
const compose = { include: [null, { concept: [null, { display: "Yes" }] }] };
const display =
  "Questionnaire.contained[1].compose.include[1].concept[1].display";
const paths = (questionnaire: unknown) =>
  translatableTexts(questionnaire).map(({ path }) => path);

test.each([undefined, null, "", [], {}])(
  "reads the compose of a ValueSet with the empty expansion %j",
  (expansion) => {
    expect(paths(contained({ compose, expansion }))).toEqual([display]);
  },
);

test("reads only ValueSets among the resources a reference names", () => {
  expect(paths(contained({ compose, resourceType: "CodeSystem" }))).toEqual([]);
});

test("names a ValueSet used for answers and units by its first kind in the catalog", () => {
  const questionnaire = {
    ...contained({ url: "https://example.org/vs", compose }),
    item: [
      {
        answerValueSet: "#answers",
        extension: [
          {
            url: "http://hl7.org/fhir/StructureDefinition/questionnaire-unitValueSet",
            valueCanonical: "https://example.org/vs",
          },
        ],
      },
    ],
  };
  expect(
    translatableTexts(questionnaire).map(({ id, path }) => ({ id, path })),
  ).toEqual([{ id: "unitValueSetDisplay", path: display }]);
});

test.each([
  ["https://example.org/vs", true],
  ["https://example.org/vs|", true],
  ["https://example.org/vs|1|2", true],
  ["https://example.org/vs|1", false],
])("resolves the canonical %s: %s", (answerValueSet, resolved) => {
  const questionnaire = {
    ...contained({ url: "https://example.org/vs", version: "1|2", compose }),
    item: [{ answerValueSet }],
  };
  expect(paths(questionnaire)).toEqual(resolved ? [display] : []);
});

test("names the pinned guide commit", () => {
  expect(questionnaireTranslatableTexts.revision).toBe(
    groveFhir.unreleased.commit,
  );
});

test("returns a blank translation that does not count", () => {
  const questionnaire = {
    language: "en",
    title: "Sleep",
    _title: { extension: [translation("de", " ")] },
  };
  expect(textTranslation(questionnaire, "title", "de")).toBe(" ");
  expect(untranslatedTexts(questionnaire, "de")).toEqual([
    "Questionnaire.title",
  ]);
  expect(untranslatedTexts(questionnaire, "en")).toEqual([
    "Questionnaire.title",
  ]);
});

test("reads a ValueSet that several items share once", () => {
  const read = vi.fn(() => compose);
  const questionnaire = contained({}, 50);
  Object.defineProperty(questionnaire.contained[1], "compose", { get: read });
  expect(paths(questionnaire)).toEqual([display]);
  expect(read).toHaveBeenCalledOnce();
});

const freeze = (value: unknown): void => {
  if (typeof value !== "object" || value === null) return;
  Object.freeze(value);
  Object.values(value).forEach(freeze);
};

test("leaves a frozen Questionnaire with null entries unchanged", () => {
  const questionnaire = {
    title: "Sleep",
    _title: { extension: [null, translation("de", "Schlaf")] },
    item: [null, { text: "Hours", _text: null, extension: [null] }],
  };
  const before = JSON.stringify(questionnaire);
  freeze(questionnaire);
  expect(questionnaireLanguages(questionnaire)).toEqual(["de"]);
  expect(untranslatedTexts(questionnaire, "de")).toEqual([
    "Questionnaire.item[1].text",
  ]);
  expect(JSON.stringify(questionnaire)).toBe(before);
});

describe("the catalog", () => {
  const catalog = {
    $schema:
      "https://grovealliance.org/fhir/catalog/schemas/questionnaire-translatable-texts.schema.json",
    schemaVersion: 0,
    fhirVersion: "4.0.1",
    version: "0.10.0",
    description: "",
    translationExtension: translationUrl,
    skippedItems: [
      { extension: "https://example.org/hidden", valueBoolean: true },
    ],
    texts: [{ id: "unit", path: ["item", { unlessSystem: "x" }, "display"] }],
  };
  const withStep = (step: unknown) => ({
    ...catalog,
    texts: [{ id: "unit", path: [step, "display"] }],
  });

  it("is accepted when every rule is known", () => {
    expect(() => {
      requireKnownCatalog(catalog, "0.10.0");
    }).not.toThrow();
  });

  it.each([
    ["schemaVersion", { ...catalog, schemaVersion: 1 }],
    ["$schema", { ...catalog, $schema: "https://example.org" }],
    ["fhirVersion", { ...catalog, fhirVersion: "5.0.0" }],
    ["version", { ...catalog, version: "0.11.0" }],
    ["skippedOptions", { ...catalog, skippedOptions: [] }],
    [
      "valueCode",
      { ...catalog, skippedItems: [{ extension: "x", valueCode: "y" }] },
    ],
    ["note", { ...catalog, texts: [{ id: "unit", path: [], note: "" }] }],
    ["when", withStep({ when: "x" })],
    ["unless", withStep({ unless: "x", when: "y" })],
    ["other", withStep({ resolve: "other" })],
    ["unknown step", withStep({})],
    ["null", withStep(null)],
    ["unless", withStep({ unless: 1 })],
    ["end in a string", { ...catalog, texts: [{ id: "unit", path: [] }] }],
    [
      "end in a string",
      { ...catalog, texts: [{ id: "unit", path: ["item", { repeat: "x" }] }] },
    ],
    [
      "translationExtension",
      { ...catalog, translationExtension: "https://example.org/other" },
    ],
  ])("is refused for its %s", (name, changed) => {
    expect(() => {
      requireKnownCatalog(changed, "0.10.0");
    }).toThrow(name);
  });

  it("fails on a step the functions do not know", async () => {
    vi.resetModules();
    vi.doMock("../src/questionnaire-translation/catalog.generated.js", () => ({
      questionnaireTranslatableTexts: withStep({ when: "x" }),
    }));
    const module = await import("../src/questionnaire-translation/index.js");
    vi.doUnmock("../src/questionnaire-translation/catalog.generated.js");
    expect(() => module.translatableTexts({ title: "Sleep" })).toThrow(
      'Unknown step {"when":"x"} of unit.',
    );
  });
});
