//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Switch as SwitchPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { type SelectionIntent, intents } from "@/theme/intents";
import { useSelectionIntent } from "@/theme/selectionIntent";
import { cn } from "@/utils/className";

export interface SwitchProps extends ComponentProps<
  typeof SwitchPrimitive.Root
> {
  /**
   * Color of the checked state.
   *
   * @default The `defaultIntent` of `GroveProvider`
   */
  intent?: SelectionIntent;
}

/**
 * A switch component for toggling between two states.
 * Built on top of [radix-ui Switch](https://www.radix-ui.com/primitives/docs/components/switch).
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Switch checked={isEnabled} onCheckedChange={setIsEnabled} />
 * ```
 *
 * @example
 * ```tsx
 * // With label
 * <SideLabel label="Enable notifications">
 *   <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
 * </SideLabel>
 * ```
 *
 * @example
 * ```tsx
 * // Disabled state
 * <Switch disabled />
 * ```
 */
export const Switch = ({
  className,
  intent: intentProp,
  ...props
}: SwitchProps) => {
  const intent = useSelectionIntent(intentProp);
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-intent={intent}
      className={cn(
        "focus-ring invalid-state data-[state=checked]:bg-intent-solid data-[state=unchecked]:bg-neutral-border peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-xs transition disabled:cursor-not-allowed disabled:opacity-50",
        intents[intent],
        // The pseudo-element grows the hit area to 24 pixels high around the 20 pixel track (WCAG 2.5.8).
        "relative after:absolute after:inset-x-0 after:-inset-y-1",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "bg-raised pointer-events-none block size-4 rounded-full shadow-lg ring-0 transition data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0",
        )}
      />
    </SwitchPrimitive.Root>
  );
};
