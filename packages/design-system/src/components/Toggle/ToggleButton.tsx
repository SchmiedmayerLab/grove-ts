//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Button, type ButtonProps } from "@/components/Button";
import type { SelectionIntent } from "@/theme/intents";
import { useSelectionIntent } from "@/theme/selectionIntent";
import { cn } from "@/utils/className";

export interface ToggleStyleProps extends Pick<ButtonProps, "size"> {
  /**
   * Look of the toggle while it is off, like the same variant of {@link Button}.
   * A toggle that is on looks like a solid button in both variants.
   *
   * @default "ghost"
   */
  variant?: "ghost" | "outline";
  /**
   * Color of the toggle while it is on.
   *
   * @default The `defaultIntent` of `GroveProvider`
   */
  intent?: SelectionIntent;
}

interface ToggleButtonProps
  extends Omit<ButtonProps, keyof ToggleStyleProps>, ToggleStyleProps {}

/**
 * The {@link Button} behind `Toggle` and `ToggleGroupItem`.
 * It is neutral while off, and solid in the color of its intent while the Radix primitive around it sets `data-state="on"`.
 */
export const ToggleButton = ({
  className,
  variant = "ghost",
  intent: intentProp,
  ...props
}: ToggleButtonProps) => {
  const intent = useSelectionIntent(intentProp);
  return (
    <Button
      variant={variant}
      intent="neutral"
      data-intent={intent}
      className={cn(
        "data-[state=on]:border-intent-solid data-[state=on]:bg-intent-solid data-[state=on]:text-intent-on-solid data-[state=on]:hover:bg-intent-solid-hover",
        intent === "brand" && "data-[state=on]:intent-brand",
        className,
      )}
      {...props}
    />
  );
};
