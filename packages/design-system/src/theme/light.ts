//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Theme } from "@/theme/utils";

/**
 * Light Theme default colors.
 */
export const lightTheme: Theme = {
  "color-page": "rgb(250 250 249)",
  "color-sunken": "rgb(244 242 240)",
  "color-raised": "rgb(255 255 255)",
  "color-overlay": "rgb(255 255 255)",
  "color-overlay-highlight":
    "color-mix(in oklab, var(--color-neutral-solid) 7%, var(--color-overlay))",
  "color-foreground": "rgb(26 22 21)",
  "color-foreground-muted": "rgb(119 114 112)",
  "color-line": "rgb(229 225 223)",
  "color-control": "rgb(143 137 134)",
  "color-focus": "rgb(43 39 37)",
  "color-neutral-solid": "rgb(43 39 37)",
  "color-neutral-on-solid": "rgb(255 255 255)",
  "color-neutral-text": "rgb(26 22 21)",
  "color-neutral-solid-hover":
    "color-mix(in oklab, var(--color-neutral-solid) 86%, var(--color-neutral-on-solid))",
  "color-neutral-subtle":
    "color-mix(in oklab, var(--color-neutral-solid) 7%, var(--color-raised))",
  "color-neutral-subtle-hover":
    "color-mix(in oklab, var(--color-neutral-solid) 6%, var(--color-neutral-subtle))",
  "color-neutral-border":
    "color-mix(in oklab, var(--color-neutral-solid) 22%, var(--color-raised))",
  "color-brand-solid": "rgb(140 21 21)",
  "color-brand-on-solid": "rgb(255 255 255)",
  "color-brand-text": "rgb(140 21 21)",
  "color-brand-solid-hover":
    "color-mix(in oklab, var(--color-brand-solid) 86%, black)",
  "color-brand-subtle":
    "color-mix(in oklab, var(--color-brand-solid) 10%, var(--color-raised))",
  "color-brand-subtle-hover":
    "color-mix(in oklab, var(--color-brand-solid) 6%, var(--color-brand-subtle))",
  "color-brand-border":
    "color-mix(in oklab, var(--color-brand-solid) 40%, var(--color-raised))",
  "color-danger-solid": "rgb(196 40 28)",
  "color-danger-on-solid": "rgb(255 255 255)",
  "color-danger-text": "rgb(179 38 27)",
  "color-danger-solid-hover":
    "color-mix(in oklab, var(--color-danger-solid) 86%, black)",
  "color-danger-subtle":
    "color-mix(in oklab, var(--color-danger-solid) 10%, var(--color-raised))",
  "color-danger-subtle-hover":
    "color-mix(in oklab, var(--color-danger-solid) 6%, var(--color-danger-subtle))",
  "color-danger-border":
    "color-mix(in oklab, var(--color-danger-solid) 40%, var(--color-raised))",
  "color-success-solid": "rgb(10 124 72)",
  "color-success-on-solid": "rgb(255 255 255)",
  "color-success-text": "rgb(14 100 60)",
  "color-success-solid-hover":
    "color-mix(in oklab, var(--color-success-solid) 86%, black)",
  "color-success-subtle":
    "color-mix(in oklab, var(--color-success-solid) 12%, var(--color-raised))",
  "color-success-subtle-hover":
    "color-mix(in oklab, var(--color-success-solid) 6%, var(--color-success-subtle))",
  "color-success-border":
    "color-mix(in oklab, var(--color-success-solid) 40%, var(--color-raised))",
  "color-warning-solid": "rgb(242 179 44)",
  "color-warning-on-solid": "rgb(43 29 0)",
  "color-warning-text": "rgb(132 84 0)",
  "color-warning-solid-hover":
    "color-mix(in oklab, var(--color-warning-solid) 86%, black)",
  "color-warning-subtle":
    "color-mix(in oklab, var(--color-warning-solid) 22%, var(--color-raised))",
  "color-warning-subtle-hover":
    "color-mix(in oklab, var(--color-warning-solid) 6%, var(--color-warning-subtle))",
  "color-warning-border":
    "color-mix(in oklab, var(--color-warning-solid) 60%, var(--color-raised))",
  "color-info-solid": "rgb(0 108 184)",
  "color-info-on-solid": "rgb(255 255 255)",
  "color-info-text": "rgb(0 92 158)",
  "color-info-solid-hover":
    "color-mix(in oklab, var(--color-info-solid) 86%, black)",
  "color-info-subtle":
    "color-mix(in oklab, var(--color-info-solid) 10%, var(--color-raised))",
  "color-info-subtle-hover":
    "color-mix(in oklab, var(--color-info-solid) 6%, var(--color-info-subtle))",
  "color-info-border":
    "color-mix(in oklab, var(--color-info-solid) 40%, var(--color-raised))",
};
