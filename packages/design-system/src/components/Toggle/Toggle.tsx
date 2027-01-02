//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Toggle as TogglePrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { ToggleButton, type ToggleStyleProps } from "./ToggleButton";

export interface ToggleProps
  extends
    Omit<ComponentProps<typeof TogglePrimitive.Root>, "asChild">,
    ToggleStyleProps {}

/**
 * A button that stays on or off, like a "bold" control or a filter that can be switched on.
 *
 * It is a {@link Button} with a pressed state, and takes its sizes.
 * While it is on, it looks like a solid button in the color of its `intent`.
 * Screen readers announce it as a button with a pressed state.
 * The label must not change with the state: "Mute" that is on, not "Mute" turning into "Unmute".
 * Use {@link Switch} for a setting with a label next to it, and {@link ToggleGroup} for a set of related toggles.
 *
 * Built on top of [radix-ui Toggle](https://www.radix-ui.com/primitives/docs/components/toggle)
 *
 * @example
 * ```tsx
 * // Uncontrolled
 * <Toggle defaultPressed>Show archived</Toggle>
 * ```
 *
 * @example
 * ```tsx
 * // Controlled, with an icon only
 * <Toggle
 *   variant="outline"
 *   className="size-10 p-0"
 *   aria-label="Pin study"
 *   pressed={isPinned}
 *   onPressedChange={setIsPinned}
 * >
 *   <Pin className="size-4" />
 * </Toggle>
 * ```
 */
export const Toggle = ({
  pressed,
  defaultPressed,
  onPressedChange,
  disabled,
  ...props
}: ToggleProps) => (
  <TogglePrimitive.Root
    asChild
    pressed={pressed}
    defaultPressed={defaultPressed}
    onPressedChange={onPressedChange}
    disabled={disabled}
  >
    <ToggleButton data-slot="toggle" {...props} />
  </TogglePrimitive.Root>
);
