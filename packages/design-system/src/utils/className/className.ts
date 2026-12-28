//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

type CustomClassGroup =
  | "focus-ring"
  | "invalid-state"
  | "no-scrollbar"
  | "interactive-opacity"
  | "native-select-chevron"
  | "hide-all-hidden"
  | "intent"
  | "reduced-motion-fade";

/**
 * tailwind-merge that knows the custom utilities defined in tailwind.css.
 * Theme colors such as `bg-raised` need no configuration, because tailwind-merge accepts any color name.
 */
const twMerge = extendTailwindMerge<CustomClassGroup>({
  extend: {
    classGroups: {
      animate: [
        {
          animate: [
            "entrance-fade",
            "entrance-fade-zoom",
            "entrance-fade-slide",
          ],
        },
      ],
      "focus-ring": ["focus-ring"],
      "invalid-state": ["invalid-state"],
      "no-scrollbar": ["no-scrollbar"],
      "interactive-opacity": ["interactive-opacity"],
      "native-select-chevron": ["native-select-chevron"],
      "hide-all-hidden": ["hide-all-hidden"],
      intent: [
        {
          intent: ["neutral", "brand", "danger", "success", "warning", "info"],
        },
      ],
      "reduced-motion-fade": ["reduced-motion-fade"],
    },
  },
});

/**
 * Combines class names with conditional logic and resolves Tailwind CSS conflicts.
 * Removes falsy values and supports nested arrays and conditional checks, like [clsx](https://github.com/lukeed/clsx).
 * When two classes set the same property, the later one wins, so `className` overrides a component's defaults.
 * Built on [tailwind-merge](https://github.com/dcastil/tailwind-merge), configured for Grove's custom utilities.
 *
 * @example
 * ```ts
 * cn("w-full bg-neutral-subtle", isActive && "bg-neutral-solid", "w-55");
 * // "bg-neutral-solid w-55" when isActive is true
 * ```
 */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
