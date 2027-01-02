//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  type TranslatableTextStep,
  questionnaireTranslatableTexts,
} from "./catalog.generated.js";

export {
  type TranslatableTextsCatalog,
  type TranslatableTextStep,
  questionnaireTranslatableTexts,
} from "./catalog.generated.js";

/** The URL of the extension that carries one translation of a string. */
export const translationExtensionUrl: string =
  questionnaireTranslatableTexts.translationExtension;

/** One text a participant sees, found in a Questionnaire. */
export interface TranslatableText {
  /** The kind of text, as the catalog names it, such as `prefix`. */
  id: string;
  /** The FHIRPath of the string, such as `Questionnaire.item[0].text`. */
  path: string;
  /** The text in the Questionnaire's base language. */
  source: string;
  /** The object that holds the string and its `_member` element. */
  holder: Readonly<Record<string, unknown>>;
  /** The name of the string member in `holder`. */
  member: string;
}

type JsonObject = Readonly<Record<string, unknown>>;

const isObject = (value: unknown): value is JsonObject =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const entries = (value: unknown): unknown[] =>
  Array.isArray(value) ? value : [];

const objects = (value: unknown): JsonObject[] =>
  Array.isArray(value) ? value.filter(isObject) : [];

/** Whether `reference`, `#id` or a canonical with an optional `|version`, names a contained ValueSet. */
const namesValueSet = (resource: JsonObject, reference: string): boolean => {
  if (resource.resourceType !== "ValueSet") return false;
  if (reference.startsWith("#")) return resource.id === reference.slice(1);
  const separator = reference.indexOf("|");
  const url = separator === -1 ? reference : reference.slice(0, separator);
  const version = separator === -1 ? "" : reference.slice(separator + 1);
  return (
    resource.url === url && (version === "" || resource.version === version)
  );
};

/** Whether an item carries an extension that the catalog skips, with its value. */
const isSkipped = (item: unknown): boolean =>
  isObject(item) &&
  objects(item.extension).some((extension) =>
    questionnaireTranslatableTexts.skippedItems.some(
      (skipped) =>
        extension.url === skipped.extension &&
        extension.valueBoolean === skipped.valueBoolean,
    ),
  );

/** Compares BCP 47 language tags, which are case-insensitive. */
export const sameLanguage = (left: string, right: string): boolean =>
  left.toLowerCase() === right.toLowerCase();

const isBlank = (text: string | undefined) => (text ?? "").trim() === "";

/** Every listed text with content, in catalog order and document order within each kind. */
export const translatableTexts = (
  questionnaire: unknown,
): TranslatableText[] => {
  const found = new Map<string, TranslatableText>();
  const visited = new Set<string>();
  const contained = entries(
    isObject(questionnaire) ? questionnaire.contained : undefined,
  );
  /** The positions of the contained ValueSets a reference names. */
  const resolve = (reference: unknown): number[] =>
    typeof reference === "string"
      ? contained.flatMap((resource, index) =>
          isObject(resource) && namesValueSet(resource, reference)
            ? [index]
            : [],
        )
      : [];
  const isEmpty = (value: unknown) =>
    value === undefined ||
    value === null ||
    value === "" ||
    (Array.isArray(value) && value.length === 0) ||
    (isObject(value) && Object.keys(value).length === 0);
  /** Follows a step object: a reference, a condition, a repetition or a selection by url or type. */
  const walkObjectStep = (
    id: string,
    node: JsonObject,
    first: Exclude<TranslatableTextStep, string>,
    rest: readonly TranslatableTextStep[],
    path: string,
  ): void => {
    if ("resolve" in first) {
      for (const index of resolve(node[first.resolve])) {
        // Items can share a ValueSet; its texts are the same for each of them.
        const visit = `${id} ${index}`;
        if (visited.has(visit)) continue;
        visited.add(visit);
        walk(id, contained[index], rest, `Questionnaire.contained[${index}]`);
      }
      return;
    }
    if ("unless" in first) {
      if (isEmpty(node[first.unless])) walk(id, node, rest, path);
      return;
    }
    if ("unlessSystem" in first) {
      if (node.system !== first.unlessSystem) walk(id, node, rest, path);
      return;
    }
    if ("repeat" in first) {
      // Positions count every entry, as FHIRPath does.
      entries(node[first.repeat]).forEach((entry, index) => {
        const entryPath = `${path}.${first.repeat}[${index}]`;
        walk(id, entry, rest, entryPath);
        walk(id, entry, [first, ...rest], entryPath);
      });
      return;
    }
    if (!("extension" in first) && !("contained" in first))
      throw new Error(`Unknown step ${JSON.stringify(first)} of ${id}.`);
    const [key, discriminator, wanted] =
      "extension" in first
        ? ["extension", "url", first.extension]
        : ["contained", "resourceType", first.contained];
    entries(node[key]).forEach((entry, index) => {
      if (isObject(entry) && entry[discriminator] === wanted)
        walk(id, entry, rest, `${path}.${key}[${index}]`);
    });
  };
  const walk = (
    id: string,
    node: unknown,
    steps: readonly TranslatableTextStep[],
    path: string,
  ): void => {
    const [first, ...rest] = steps;
    if (!isObject(node) || first === undefined) return;
    if (typeof first !== "string") {
      walkObjectStep(id, node, first, rest, path);
      return;
    }
    if (rest.length === 0) {
      const value = node[first];
      const textPath = `${path}.${first}`;
      // An answer and a unit ValueSet can be the same one, which reports its texts once.
      if (typeof value === "string" && !isBlank(value) && !found.has(textPath))
        found.set(textPath, {
          id,
          path: textPath,
          source: value,
          holder: node,
          member: first,
        });
      return;
    }
    // FHIRPath names the JSON element `_text` of a primitive `text` as `text`.
    const name = first.replace(/^_/, "");
    const child = node[first];
    const entries = Array.isArray(child) ? child : [child];
    entries.forEach((entry: unknown, index) => {
      // A skipped item, such as a hidden one, is not shown, and neither is anything beneath it.
      if (first === "item" && isSkipped(entry)) return;
      const entryPath = Array.isArray(child)
        ? `${path}.${name}[${index}]`
        : `${path}.${name}`;
      walk(id, entry, rest, entryPath);
      if (first === "item") walk(id, entry, steps, entryPath);
    });
  };
  for (const text of questionnaireTranslatableTexts.texts)
    walk(text.id, questionnaire, text.path, "Questionnaire");
  return [...found.values()];
};

/** The translation extensions of a string member, as language and content. */
export const textTranslations = (
  holder: JsonObject,
  member: string,
): Array<{ language: string; content: string | undefined }> => {
  const element = holder[`_${member}`];
  if (!isObject(element)) return [];
  return objects(element.extension)
    .filter((extension) => extension.url === translationExtensionUrl)
    .flatMap((extension) => {
      const parts = objects(extension.extension);
      const language = parts.find((part) => part.url === "lang")?.valueCode;
      const content = parts.find((part) => part.url === "content");
      const value = content?.valueString ?? content?.valueMarkdown;
      return typeof language === "string"
        ? [{ language, content: typeof value === "string" ? value : undefined }]
        : [];
    });
};

/**
 * The first translation of a string member into `language`, compared without regard to case.
 * A blank translation is returned as it is; `isTranslated` counts it as missing.
 */
export const textTranslation = (
  holder: JsonObject,
  member: string,
  language: string,
): string | undefined =>
  textTranslations(holder, member).find((translation) =>
    sameLanguage(translation.language, language),
  )?.content;

/**
 * Whether a listed text has a translation with content into `language`. A text is not
 * a translation of itself, so this is usually `false` for the base `Questionnaire.language`.
 */
export const isTranslated = (
  text: TranslatableText,
  language: string,
): boolean => !isBlank(textTranslation(text.holder, text.member, language));

/**
 * The FHIRPaths of the listed texts without a translation with content into `language`. For the
 * base `Questionnaire.language` that is usually every text, because a text is not a translation
 * of itself; leave that language out when looking for missing translations.
 */
export const untranslatedTexts = (
  questionnaire: unknown,
  language: string,
): string[] =>
  translatableTexts(questionnaire)
    .filter((text) => !isTranslated(text, language))
    .map((text) => text.path);

/**
 * The base `Questionnaire.language` first, then each language a listed text has a translation
 * with content into, once regardless of case, sorted.
 */
export const questionnaireLanguages = (questionnaire: unknown): string[] => {
  const base =
    isObject(questionnaire) && typeof questionnaire.language === "string"
      ? questionnaire.language
      : undefined;
  const seen = new Set(base === undefined ? [] : [base.toLowerCase()]);
  const found: string[] = [];
  for (const text of translatableTexts(questionnaire)) {
    for (const { language } of textTranslations(text.holder, text.member)) {
      if (seen.has(language.toLowerCase()) || !isTranslated(text, language))
        continue;
      seen.add(language.toLowerCase());
      found.push(language);
    }
  }
  found.sort((left, right) =>
    left.toLowerCase() < right.toLowerCase() ? -1 : 1,
  );
  return base === undefined ? found : [base, ...found];
};
