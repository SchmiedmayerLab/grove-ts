//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Slider as SliderPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/utils/className";

export interface SliderProps extends ComponentProps<
  typeof SliderPrimitive.Root
> {
  /** Accessible name of each thumb, when no visible label names it. */
  "aria-label"?: string;
  /** Id of the element that labels each thumb, such as a question's label. */
  "aria-labelledby"?: string;
  /** Id of the element that describes each thumb. */
  "aria-describedby"?: string;
}

/**
 * A slider for one value, or a range with one thumb per value.
 * The thumbs carry the `slider` role, so the accessible name goes to them.
 *
 * Built on top of [Radix UI Slider](https://www.radix-ui.com/primitives/docs/components/slider).
 *
 * @example
 * ```tsx
 * <Slider
 *   aria-labelledby="mood-label"
 *   min={0}
 *   max={10}
 *   step={1}
 *   value={[mood]}
 *   onValueChange={([next]) => setMood(next)}
 * />
 * ```
 */
export const Slider = ({
  className,
  value,
  defaultValue,
  min = 0,
  max = 100,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SliderProps) => {
  const thumbs = (value ?? defaultValue ?? [min]).length;
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      value={value}
      defaultValue={defaultValue}
      min={min}
      max={max}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="bg-input relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 forced-colors:border forced-colors:border-[CanvasText]"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none"
        />
      </SliderPrimitive.Track>
      {Array.from({ length: thumbs }, (_, index) => (
        <SliderPrimitive.Thumb
          // Thumbs have no identity besides their position.
          key={index}
          data-slot="slider-thumb"
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          className="focus-ring border-primary bg-surface-primary block size-4 shrink-0 rounded-full border-2 shadow-sm transition data-disabled:pointer-events-none"
        />
      ))}
    </SliderPrimitive.Root>
  );
};
