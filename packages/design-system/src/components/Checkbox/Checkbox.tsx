//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Checkbox as CheckboxPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/utils/className";

type CheckboxProps = ComponentProps<typeof CheckboxPrimitive.Root>;

/**
 * Checkbox component, it implements just the Checkbox control input.
 *
 * Use {@link CheckboxGroup} for a complete checkbox selection list component.
 *
 * @example
 * ```tsx
 * // It's typically used with a SideLabel for proper labeling
 * <SideLabel label="Show unread only">
 *   <Checkbox checked={checked} onCheckedChange={setChecked} />
 * </SideLabel>
 * ```
 *
 * @example
 * ```tsx
 * // With aria-label for standalone usage
 * <Checkbox
 *   checked={checked}
 *   onCheckedChange={setChecked}
 *   aria-label="Checkbox"
 * />
 * ```
 */
export const Checkbox = ({ className, ...props }: CheckboxProps) => (
  <CheckboxPrimitive.Root
    data-slot="checkbox"
    className={cn(
      "focus-ring flex items-center justify-center border-input peer size-4 shrink-0 rounded-sm border disabled:cursor-not-allowed disabled:opacity-50",
      // The mark is a pseudo-element, so checking a box changes a color and no layout.
      "after:size-2.5 after:rounded-xs data-[state=checked]:after:bg-primary data-[state=indeterminate]:after:bg-primary",
      // In forced colors, a system color keeps the mark visible.
      "forced-colors:after:forced-color-adjust-none forced-colors:data-[state=checked]:after:bg-[Highlight] forced-colors:data-[state=indeterminate]:after:bg-[Highlight]",
      className,
    )}
    {...props}
  />
);
