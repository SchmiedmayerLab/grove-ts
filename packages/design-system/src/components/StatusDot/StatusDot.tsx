//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { useGroveTranslations } from "@/messages/messages";
import { intents } from "@/theme/intents";
import { cn } from "@/utils/className";

const intentColors = "bg-intent-solid [--glow-color:var(--intent-solid)]";

export const statusDotVariance = cva("rounded-full", {
  variants: {
    /**
     * Controls the meaning of the dot, and with it the color.
     * - `neutral`: inactive or unknown state
     * - `brand`: active state, in the color of the application
     * - `success`: positive state
     * - `warning`: state that needs attention
     * - `danger`: negative or error state
     * - `info`: information without a judgement
     *
     * @default "neutral"
     */
    intent: {
      neutral:
        "bg-foreground-muted [--glow-color:var(--color-foreground-muted)]",
      brand: [intents.brand, intentColors],
      success: [intents.success, intentColors],
      warning: [intents.warning, intentColors],
      danger: [intents.danger, intentColors],
      info: [intents.info, intentColors],
    },
    /**
     * Controls the size of the status dot.
     * - `sm`: size-2 (0.5rem) diameter
     * - `md`: size-3 (0.75rem) diameter
     * - `lg`: size-4 (1rem) diameter
     *
     * @default "sm"
     */
    size: {
      sm: "size-2 [--glow-size:1px]",
      md: "size-3 [--glow-size:2px]",
      lg: "size-4 [--glow-size:3px]",
    },
    /**
     * Controls the visual appearance of the dot.
     * - `solid`: standard filled dot
     * - `glow`: dot with a subtle glow effect
     *
     * @default "solid"
     */
    appearance: {
      solid: "",
      glow: "border-(length:--glow-size) border-(--glow-color)/50 bg-clip-padding shadow-[0_0_calc(var(--glow-size)*3)_color-mix(in_srgb,var(--glow-color)_30%,transparent)]",
    },
  },
  defaultVariants: {
    intent: "neutral",
    size: "sm",
    appearance: "solid",
  },
});

export interface StatusDotProps
  extends ComponentProps<"div">, VariantProps<typeof statusDotVariance> {
  /**
   * Screen reader label for the status dot.
   * If not provided, a default label will be generated based on the intent.
   */
  "aria-label"?: string;
  /**
   * Whether the status dot should be hidden from screen readers.
   * Use this when the status is already described by surrounding text.
   *
   * @default false
   */
  "aria-hidden"?: boolean;
}

/**
 * A small visual indicator used to represent status, state, or activity.
 * Status dots are commonly used in badges, lists, and other UI components
 * to provide quick visual feedback about an item's state.
 *
 * @example
 * ```tsx
 * // Basic status dot with automatic aria-label
 * <StatusDot intent="success" />
 * ```
 *
 * @example
 * ```tsx
 * // With custom aria-label
 * <StatusDot intent="success" aria-label="Task completed successfully" />
 * ```
 *
 * @example
 * ```tsx
 * // Hidden from screen readers when status is described elsewhere
 * <StatusDot intent="success" aria-hidden />
 * ```
 *
 * @example
 * ```tsx
 * // Different intents
 * <StatusDot intent="brand" />
 * <StatusDot intent="warning" />
 * <StatusDot intent="danger" />
 * ```
 *
 * @example
 * ```tsx
 * // Different sizes
 * <StatusDot intent="success" size="sm" />
 * <StatusDot intent="success" size="md" />
 * <StatusDot intent="success" size="lg" />
 * ```
 *
 * @example
 * ```tsx
 * // Glow appearance for emphasis
 * <StatusDot intent="success" appearance="glow" />
 * ```
 *
 * @example
 * ```tsx
 * // Custom colors
 * <StatusDot intent={null} className="bg-blue-500" aria-label="In progress" />
 * <StatusDot intent={null} appearance="glow" className="bg-purple-500 [--glow-color:var(--color-purple-500)]" aria-label="Active" />
 * ```
 *
 * @example
 * ```tsx
 * // Custom size
 * <StatusDot size={null} className="size-10" />
 * <StatusDot size={null} appearance="glow" className="size-10 [--glow-size:4px]" />
 * ```
 */
export const StatusDot = ({
  className,
  intent = "neutral",
  size = "sm",
  appearance = "solid",
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden = false,
  ...props
}: StatusDotProps) => {
  const t = useGroveTranslations();
  const getEffectiveAriaLabel = () => {
    if (ariaHidden) return undefined;
    if (ariaLabel) return ariaLabel;
    return t(`statusDot.${intent ?? "none"}`);
  };

  return (
    <div
      data-slot="status-dot"
      data-intent={intent}
      data-size={size}
      data-appearance={appearance}
      role="img"
      aria-label={getEffectiveAriaLabel()}
      aria-hidden={ariaHidden}
      className={cn(statusDotVariance({ intent, size, appearance }), className)}
      {...props}
    />
  );
};
