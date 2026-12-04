//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { type SelectionIntent, intents } from "@/theme/intents";
import { useSelectionIntent } from "@/theme/selectionIntent";
import { cn } from "@/utils/className";

/**
 * State provider for the radio. Radio cannot be rendered without a parent.
 *
 * Use {@link RadioGroup} for a complete radio selection list component.
 */
export const RadioRoot = RadioGroupPrimitive.Root;

export interface RadioProps extends ComponentProps<
  typeof RadioGroupPrimitive.Item
> {
  /**
   * Color of the selected state.
   *
   * @default The `defaultIntent` of `GroveProvider`
   */
  intent?: SelectionIntent;
}

/**
 * Radio component, it implements just the Radio control input.
 * It must be wrapped in a RadioGroup.Root.
 *
 * Use {@link RadioGroup} for a complete radio selection list component.
 *
 * @example
 * ```tsx
 * <RadioRoot
 *   onValueChange={(value) => console.log(value)}
 *   defaultValue="unread"
 * >
 *   <Radio value="unread" />
 * </RadioRoot>
 * ```
 *
 *
 * @example
 * ```tsx
 * // typically wrapped with SideLabel for proper labeling
 * <SideLabel label="Unread">
 *   <Radio value="unread" />
 * </SideLabel>
 * ```
 */
export const Radio = ({
  className,
  intent: intentProp,
  ...props
}: RadioProps) => {
  const intent = useSelectionIntent(intentProp);
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio"
      data-intent={intent}
      className={cn(
        "focus-ring invalid-state flex items-center justify-center border-control size-4 shrink-0 rounded-full border disabled:cursor-not-allowed disabled:opacity-50",
        intents[intent],
        // An invalid RadioGroup or CheckboxGroup marks all of its options.
        "in-aria-invalid:border-danger-solid in-aria-invalid:focus-visible:ring-danger-text",
        // The pseudo-element grows the hit area to 24 by 24 pixels around the 16 pixel box (WCAG 2.5.8).
        "relative after:absolute after:-inset-1.25",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-indicator"
        className="bg-intent-solid flex size-2 items-center justify-center rounded-full"
      />
    </RadioGroupPrimitive.Item>
  );
};
