//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { intents } from "@/theme/intents";
import { cn } from "@/utils/className";
import type { AsChildProp } from "@/utils/misc";

export const badgeVariance = cva(
  "inline-flex items-center justify-center border transition focus-ring focus-visible:ring-intent-focus",
  {
    variants: {
      /**
       * Controls the visual style of the badge, in the colors of its `intent`.
       * - `solid`: filled.
       * - `subtle`: quiet fill.
       * - `outline`: bordered, transparent fill.
       *
       * @default "solid"
       */
      variant: {
        solid:
          "border-transparent bg-intent-solid text-intent-on-solid shadow-sm hover:bg-intent-solid-hover",
        subtle: "border-transparent bg-intent-subtle text-intent-text",
        outline: "border-intent-border text-intent-text",
      },
      /**
       * Controls the meaning of the badge, and with it the color.
       * - `neutral`: every label without a special meaning.
       * - `brand`: labels that promote the application.
       * - `success`: positive and successful statuses.
       * - `warning`: potential upcoming problems or semi-success statuses.
       * - `danger`: negative and unsuccessful statuses.
       * - `info`: information without a judgement.
       *
       * @default "neutral"
       */
      intent: intents,
      /**
       * Affects padding, font size, border radius and gap.
       * - `sm`
       * - `lg`
       *
       * @default "sm"
       */
      size: {
        sm: "px-2.5 py-0.5 text-xs rounded-md gap-1 font-semibold",
        lg: "text-sm px-3 py-2 rounded-2xl gap-3 font-medium",
      },
    },
    defaultVariants: {
      variant: "solid",
      intent: "neutral",
      size: "sm",
    },
  },
);

export interface BadgeProps
  extends ComponentProps<"div">, VariantProps<typeof badgeVariance> {
  asChild?: AsChildProp;
}

/**
 * A status descriptor for UI elements.
 * Badges are used to highlight an item's status for quick recognition.
 *
 * @example
 * ```tsx
 * // Default badge
 * <Badge>New</Badge>
 * ```
 *
 * @example
 * ```tsx
 * // Different styles and meanings
 * <Badge variant="subtle">Draft</Badge>
 * <Badge intent="danger">Error</Badge>
 * <Badge variant="subtle" intent="success">Synced</Badge>
 * ```
 *
 * @example
 * ```tsx
 * // Different sizes
 * <Badge size="sm">Small</Badge>
 * <Badge size="lg">Large</Badge>
 * ```
 *
 * @example
 * ```tsx
 * // As child element
 * <Badge asChild>
 *   <button>Click me</button>
 * </Badge>
 * ```
 */
export const Badge = ({
  className,
  variant = "solid",
  intent = "neutral",
  size = "sm",
  asChild,
  ...props
}: BadgeProps) => {
  const Component = asChild ? Slot.Root : "div";
  return (
    <Component
      data-slot="badge"
      data-variant={variant}
      data-intent={intent}
      data-size={size}
      className={cn(badgeVariance({ variant, intent, size }), className)}
      {...props}
    />
  );
};
