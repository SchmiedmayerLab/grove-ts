//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Checkbox as CheckboxPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { type SelectionIntent, intents } from "@/theme/intents";
import { useSelectionIntent } from "@/theme/selectionIntent";
import { cn } from "@/utils/className";

export interface CheckboxProps extends ComponentProps<
  typeof CheckboxPrimitive.Root
> {
  /**
   * Color of the checked state.
   *
   * @default The `defaultIntent` of `GroveProvider`
   */
  intent?: SelectionIntent;
}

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
export const Checkbox = ({
  className,
  intent: intentProp,
  ...props
}: CheckboxProps) => {
  const intent = useSelectionIntent(intentProp);
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-intent={intent}
      className={cn(
        "focus-ring invalid-state flex items-center justify-center border-control peer size-4 shrink-0 rounded-sm border disabled:cursor-not-allowed disabled:opacity-50",
        intents[intent],
        // An invalid RadioGroup or CheckboxGroup marks all of its options.
        "in-aria-invalid:border-danger-solid in-aria-invalid:focus-visible:ring-danger-text",
        // The pseudo-element grows the hit area to 24 by 24 pixels around the 16 pixel box (WCAG 2.5.8).
        "relative after:absolute after:-inset-1.25",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className={cn(
          "bg-intent-solid flex size-2.5 items-center justify-center rounded-xs",
          // A bar instead of the checked square tells "some" apart from "all".
          "data-[state=indeterminate]:h-0.5",
        )}
      />
    </CheckboxPrimitive.Root>
  );
};
