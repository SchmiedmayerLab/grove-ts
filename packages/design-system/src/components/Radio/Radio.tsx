//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/utils/className";

/**
 * State provider for the radio. Radio cannot be rendered without a parent.
 *
 * Use {@link RadioGroup} for a complete radio selection list component.
 */
export const RadioRoot = RadioGroupPrimitive.Root;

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
  ...props
}: ComponentProps<typeof RadioGroupPrimitive.Item>) => (
  <RadioGroupPrimitive.Item
    data-slot="radio"
    className={cn(
      "focus-ring flex items-center justify-center border-input size-4 shrink-0 rounded-full border disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  >
    <RadioGroupPrimitive.Indicator
      data-slot="radio-indicator"
      // Forced colors replace the background by the page color, so the dot states its own system color.
      className="bg-primary flex size-2 items-center justify-center rounded-full forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none"
    />
  </RadioGroupPrimitive.Item>
);
