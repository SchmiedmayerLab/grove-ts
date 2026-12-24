//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import fixtures from "../fixtures/questionnaire-translation-cases.json" with { type: "json" };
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

test("reads a translation without regard to case", () => {
  const holder = {
    text: "Hello",
    _text: {
      extension: [
        {
          url: "http://hl7.org/fhir/StructureDefinition/translation",
          extension: [
            { url: "lang", valueCode: "de-DE" },
            { url: "content", valueString: "Hallo" },
          ],
        },
      ],
    },
  };
  expect(textTranslation(holder, "text", "DE-de")).toBe("Hallo");
  expect(textTranslation(holder, "text", "fr")).toBeUndefined();
});
