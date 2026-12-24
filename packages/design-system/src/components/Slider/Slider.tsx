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
  /** Accessible name when no visible label names the slider. */
  "aria-label"?: string;
  /** Id of the element that labels the slider, such as a question's label. */
  "aria-labelledby"?: string;
  /** Id of the element that describes the slider. */
  "aria-describedby"?: string;
  /**
   * Accessible names of the thumbs of a range, in the order of the values.
   * Two thumbs are "Minimum" and "Maximum" by default.
   */
  thumbLabels?: readonly string[];
}

/**
 * A slider for one value, or a range with one thumb per value.
 * The thumb of a single value takes the accessible name.
 * A range is a group with that name, and each of its thumbs has a name of its own.
 *
 * Built on top of [Radix UI Slider](https://www.radix-ui.com/primitives/docs/components/slider).
 *
 * @example
 * ```tsx
 * <Slider
 *   aria-labelledby="mood-label"
 *   max={10}
 *   value={[mood]}
 *   onValueChange={([next]) => setMood(next)}
 * />
 * ```
 *
 * @example
 * ```tsx
 * // The label of a Field has the id `${field.id}-label`.
 * <Field
 *   control={form.control}
 *   name="mood"
 *   label="Mood"
 *   render={({ field }) => (
 *     <Slider
 *       aria-labelledby={`${field.id}-label`}
 *       value={[field.value]}
 *       onValueChange={([next]) => field.onChange(next)}
 *       onBlur={field.onBlur}
 *     />
 *   )}
 * />
 * ```
 */
export const Slider = ({
  className,
  value,
  defaultValue,
  thumbLabels,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SliderProps) => {
  const thumbs = (value ?? defaultValue)?.length ?? 1;
  const isRange = thumbs > 1;
  // Radix names the thumbs of a range itself unless a label prop is present, even an undefined one.
  const labels = {
    ...(ariaLabel !== undefined && { "aria-label": ariaLabel }),
    ...(ariaLabelledBy !== undefined && { "aria-labelledby": ariaLabelledBy }),
    ...(ariaDescribedBy !== undefined && {
      "aria-describedby": ariaDescribedBy,
    }),
  };
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      value={value}
      defaultValue={defaultValue}
      {...(isRange && { role: "group", ...labels })}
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
      {Array.from({ length: thumbs }, (_, index) => {
        const thumbLabel = thumbLabels?.[index];
        return (
          <SliderPrimitive.Thumb
            // Thumbs have no identity besides their position.
            key={index}
            data-slot="slider-thumb"
            {...(isRange
              ? thumbLabel !== undefined && { "aria-label": thumbLabel }
              : labels)}
            // The pseudo-element makes the 16 px thumb a 24 px target.
            className="focus-ring border-primary bg-surface-primary relative block size-4 shrink-0 rounded-full border-2 shadow-sm transition before:absolute before:-inset-1.5 data-disabled:pointer-events-none"
          />
        );
      })}
    </SliderPrimitive.Root>
  );
};
