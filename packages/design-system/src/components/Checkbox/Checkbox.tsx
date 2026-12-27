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
      className,
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      data-slot="checkbox-indicator"
      // Forced colors replace the background by the page color, so the mark states its own system color.
      className="bg-primary flex size-2.5 items-center justify-center rounded-xs forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none"
    />
  </CheckboxPrimitive.Root>
);
