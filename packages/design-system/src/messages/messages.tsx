//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { isUndefined, mapValues, omitBy } from "es-toolkit";
import { createContext, Fragment, type ReactNode, use } from "react";
import { createTranslator } from "use-intl/core";
import { enMessages } from "./en";

type EnMessages = typeof enMessages;

/**
 * Complete set of messages used by Grove components.
 * Use it to type a full translation, so that missing messages are reported.
 */
export type GroveMessages = {
  -readonly [Component in keyof EnMessages]: {
    -readonly [Key in keyof EnMessages[Component]]: string;
  };
};

/**
 * Any subset of {@link GroveMessages}.
 */
export type PartialGroveMessages = {
  [Component in keyof GroveMessages]?: Partial<GroveMessages[Component]>;
};

const mergeMessages = (messages: PartialGroveMessages) =>
  mapValues(enMessages, (defaults, component) => ({
    ...defaults,
    ...omitBy(messages[component] ?? {}, isUndefined),
    // Translations have the same keys, so the literal types of the English messages describe their arguments.
  })) as unknown as EnMessages;

/**
 * Creates a translator for Grove messages.
 * Messages that are not provided fall back to English.
 *
 * @internal
 */
export const createGroveTranslator = (
  locale = "en",
  messages: PartialGroveMessages = {},
) => createTranslator({ locale, messages: mergeMessages(messages) });

export type GroveTranslator = ReturnType<typeof createGroveTranslator>;

const defaultTranslator = createGroveTranslator();

/**
 * Grove keeps its messages in a context of its own,
 * so that they never replace the messages of an application that uses use-intl or next-intl.
 *
 * @internal
 */
export const GroveTranslatorContext =
  createContext<GroveTranslator>(defaultTranslator);

/**
 * Returns the translator for Grove messages. Uses English outside of `GroveProvider`.
 *
 * @internal
 */
export const useGroveTranslations = () => use(GroveTranslatorContext);

/**
 * Allows passing a ReactNode as an argument of a message formatted with `t.rich`.
 *
 * @remarks
 * `t.rich` renders React nodes, but its types only accept strings.
 * The fragment provides the key that React requires for the resulting list.
 *
 * @internal
 */
export const nodeArgument = (node: ReactNode) =>
  (typeof node === "string" ? (
    node
  ) : (
    <Fragment key="argument">{node}</Fragment>
  )) as string;
