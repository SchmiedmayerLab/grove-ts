//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Meaning of a component, as the role whose colors it takes.
 * The `intent-*` classes select the role, and classes such as `bg-intent-solid` use its colors.
 */
export const intents = {
  neutral: "intent-neutral",
  brand: "intent-brand",
  success: "intent-success",
  warning: "intent-warning",
  danger: "intent-danger",
  info: "intent-info",
} as const;

export type Intent = keyof typeof intents;

/**
 * Intent of a menu item, which either is a regular action or deletes something.
 */
export type MenuItemIntent = Extract<Intent, "neutral" | "danger">;

/**
 * Intent of a main action or a selection, such as a checked checkbox.
 * The other intents are left out, because neither is a status.
 */
export type SelectionIntent = Extract<Intent, "neutral" | "brand">;
