//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { CSSProperties } from "react";

/**
 * CSS color value.
 * @example rgb(255 255 255)
 * @example color-mix(in oklab, var(--color-brand-solid) 10%, var(--color-raised))
 */
// eslint-disable-next-line sonarjs/redundant-type-aliases -- The semantic alias documents the value's role in theme tokens.
type CSSColor = string;

/**
 * Interface of theme variables used by the design-system.
 *
 * @remarks
 * `page`, `sunken`, `raised` and `overlay` are the backgrounds, `foreground` and `foreground-muted` the text on them.
 * `overlay-highlight` marks the focused item of a menu, mixed from `neutral-solid` and `overlay`.
 * `line` is decorative, `control` draws small controls such as a checkbox, and `focus` is the focus ring of elements without a role, and marks selected text.
 *
 * The roles `neutral`, `brand`, `danger`, `success`, `warning` and `info` have the same slots:
 * - `solid` fills an element, and `on-solid` is the text on that fill.
 * - `text` is colored text on a background or on `subtle`, and the focus ring of an element of the role.
 * - `subtle` is a quiet tint.
 * - `border` outlines an element of the role. `neutral-border` also outlines text fields.
 *
 * `subtle`, `border` and the hover colors are mixed from `solid` and `raised`, so a role only needs `solid`, `on-solid` and `text`.
 */
export interface Theme {
  [key: string]: string;
  "color-page": CSSColor;
  "color-sunken": CSSColor;
  "color-raised": CSSColor;
  "color-overlay": CSSColor;
  "color-overlay-highlight": CSSColor;
  "color-foreground": CSSColor;
  "color-foreground-muted": CSSColor;
  "color-line": CSSColor;
  "color-control": CSSColor;
  "color-focus": CSSColor;
  "color-neutral-solid": CSSColor;
  "color-neutral-on-solid": CSSColor;
  "color-neutral-text": CSSColor;
  "color-neutral-solid-hover": CSSColor;
  "color-neutral-subtle": CSSColor;
  "color-neutral-subtle-hover": CSSColor;
  "color-neutral-border": CSSColor;
  "color-brand-solid": CSSColor;
  "color-brand-on-solid": CSSColor;
  "color-brand-text": CSSColor;
  "color-brand-solid-hover": CSSColor;
  "color-brand-subtle": CSSColor;
  "color-brand-subtle-hover": CSSColor;
  "color-brand-border": CSSColor;
  "color-danger-solid": CSSColor;
  "color-danger-on-solid": CSSColor;
  "color-danger-text": CSSColor;
  "color-danger-solid-hover": CSSColor;
  "color-danger-subtle": CSSColor;
  "color-danger-subtle-hover": CSSColor;
  "color-danger-border": CSSColor;
  "color-success-solid": CSSColor;
  "color-success-on-solid": CSSColor;
  "color-success-text": CSSColor;
  "color-success-solid-hover": CSSColor;
  "color-success-subtle": CSSColor;
  "color-success-subtle-hover": CSSColor;
  "color-success-border": CSSColor;
  "color-warning-solid": CSSColor;
  "color-warning-on-solid": CSSColor;
  "color-warning-text": CSSColor;
  "color-warning-solid-hover": CSSColor;
  "color-warning-subtle": CSSColor;
  "color-warning-subtle-hover": CSSColor;
  "color-warning-border": CSSColor;
  "color-info-solid": CSSColor;
  "color-info-on-solid": CSSColor;
  "color-info-text": CSSColor;
  "color-info-solid-hover": CSSColor;
  "color-info-subtle": CSSColor;
  "color-info-subtle-hover": CSSColor;
  "color-info-border": CSSColor;
}

/**
 * Color-scheme preference used by {@link GroveProvider}.
 * `system` follows the browser's `prefers-color-scheme` setting.
 */
export type ColorScheme = "light" | "dark" | "system";

/**
 * A concrete color scheme after resolving a system preference.
 */
export type ResolvedColorScheme = Exclude<ColorScheme, "system">;

/**
 * Changes to the default theme of each color scheme.
 * Tokens that are left out keep their default.
 */
export interface GroveThemes {
  light: Partial<Theme>;
  dark: Partial<Theme>;
}

export type ThemeCSSProperties = CSSProperties & Record<`--${string}`, string>;

/**
 * Converts Grove theme tokens into inheritable CSS custom properties.
 */
export const themeToCSSProperties = (theme: Theme): ThemeCSSProperties =>
  Object.fromEntries(
    Object.entries(theme).map(([name, value]) => [`--${name}`, value]),
  );
