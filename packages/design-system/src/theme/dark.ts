//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Theme } from "@/theme/utils";

/**
 * Dark Theme default colors.
 */
export const darkTheme: Theme = {
  "color-page": "rgb(20 20 19)",
  "color-sunken": "rgb(13 13 12)",
  "color-raised": "rgb(31 31 29)",
  "color-overlay": "rgb(38 38 36)",
  "color-overlay-highlight":
    "color-mix(in oklab, var(--color-neutral-solid) 13%, var(--color-overlay))",
  "color-foreground": "rgb(240 238 236)",
  "color-foreground-muted": "rgb(184 179 175)",
  "color-line": "rgb(52 50 47)",
  "color-control": "rgb(117 112 108)",
  "color-focus": "rgb(236 234 231)",
  "color-neutral-solid": "rgb(236 234 231)",
  "color-neutral-on-solid": "rgb(26 22 21)",
  "color-neutral-text": "rgb(240 238 236)",
  "color-neutral-solid-hover":
    "color-mix(in oklab, var(--color-neutral-solid) 86%, var(--color-neutral-on-solid))",
  "color-neutral-subtle":
    "color-mix(in oklab, var(--color-neutral-solid) 10%, var(--color-raised))",
  "color-neutral-subtle-hover":
    "color-mix(in oklab, var(--color-neutral-solid) 8%, var(--color-neutral-subtle))",
  "color-neutral-border":
    "color-mix(in oklab, var(--color-neutral-solid) 36%, var(--color-raised))",
  "color-brand-solid": "rgb(181 26 26)",
  "color-brand-on-solid": "rgb(255 255 255)",
  "color-brand-text": "rgb(255 106 92)",
  "color-brand-solid-hover":
    "color-mix(in oklab, var(--color-brand-solid) 86%, black)",
  "color-brand-subtle":
    "color-mix(in oklab, var(--color-brand-solid) 26%, var(--color-raised))",
  "color-brand-subtle-hover":
    "color-mix(in oklab, var(--color-brand-solid) 8%, var(--color-brand-subtle))",
  "color-brand-border":
    "color-mix(in oklab, var(--color-brand-solid) 60%, var(--color-raised))",
  "color-danger-solid": "rgb(214 58 43)",
  "color-danger-on-solid": "rgb(255 255 255)",
  "color-danger-text": "rgb(255 122 102)",
  "color-danger-solid-hover":
    "color-mix(in oklab, var(--color-danger-solid) 86%, black)",
  "color-danger-subtle":
    "color-mix(in oklab, var(--color-danger-solid) 22%, var(--color-raised))",
  "color-danger-subtle-hover":
    "color-mix(in oklab, var(--color-danger-solid) 8%, var(--color-danger-subtle))",
  "color-danger-border":
    "color-mix(in oklab, var(--color-danger-solid) 55%, var(--color-raised))",
  "color-success-solid": "rgb(36 132 83)",
  "color-success-on-solid": "rgb(255 255 255)",
  "color-success-text": "rgb(95 196 141)",
  "color-success-solid-hover":
    "color-mix(in oklab, var(--color-success-solid) 86%, black)",
  "color-success-subtle":
    "color-mix(in oklab, var(--color-success-solid) 26%, var(--color-raised))",
  "color-success-subtle-hover":
    "color-mix(in oklab, var(--color-success-solid) 8%, var(--color-success-subtle))",
  "color-success-border":
    "color-mix(in oklab, var(--color-success-solid) 60%, var(--color-raised))",
  "color-warning-solid": "rgb(242 179 44)",
  "color-warning-on-solid": "rgb(43 29 0)",
  "color-warning-text": "rgb(240 192 80)",
  "color-warning-solid-hover":
    "color-mix(in oklab, var(--color-warning-solid) 86%, black)",
  "color-warning-subtle":
    "color-mix(in oklab, var(--color-warning-solid) 18%, var(--color-raised))",
  "color-warning-subtle-hover":
    "color-mix(in oklab, var(--color-warning-solid) 8%, var(--color-warning-subtle))",
  "color-warning-border":
    "color-mix(in oklab, var(--color-warning-solid) 45%, var(--color-raised))",
  "color-info-solid": "rgb(20 112 184)",
  "color-info-on-solid": "rgb(255 255 255)",
  "color-info-text": "rgb(133 204 255)",
  "color-info-solid-hover":
    "color-mix(in oklab, var(--color-info-solid) 86%, black)",
  "color-info-subtle":
    "color-mix(in oklab, var(--color-info-solid) 26%, var(--color-raised))",
  "color-info-subtle-hover":
    "color-mix(in oklab, var(--color-info-solid) 8%, var(--color-info-subtle))",
  "color-info-border":
    "color-mix(in oklab, var(--color-info-solid) 60%, var(--color-raised))",
};
