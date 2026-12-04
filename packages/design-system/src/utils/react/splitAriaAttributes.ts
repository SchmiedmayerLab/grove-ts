//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { omitBy, pickBy } from "es-toolkit";
import type { AriaAttributes } from "react";

type WithoutAria<Props> = Props extends unknown
  ? Omit<Props, keyof AriaAttributes>
  : never;

const isAriaAttribute = (_value: unknown, key: PropertyKey) =>
  String(key).startsWith("aria-");

/**
 * Splits properties into the `aria-*` attributes and the rest.
 * Useful for a component whose accessible element is not the one that receives the other properties.
 *
 * @example
 * ```tsx
 * const [ariaAttributes, calendarProps] = splitAriaAttributes(props);
 * ```
 */
export const splitAriaAttributes = <Props extends object>(props: Props) =>
  [
    pickBy(props, isAriaAttribute) as AriaAttributes,
    omitBy(props, isAriaAttribute) as WithoutAria<Props>,
  ] as const;
