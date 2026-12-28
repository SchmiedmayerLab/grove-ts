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
import { cn } from "@/utils/className";
import type { AsChildProp } from "@/utils/misc";

export const badgeVariance = cva(
  "inline-flex items-center justify-center border transition focus-ring",
  {
    variants: {
      /**
       * Controls the visual variant of the badge.
       * - `default`: filled with primary color.
       * - `secondary`: filled with secondary color.
       * - `success`: filled with success color.
       *    Should be used for indicating positive and successful statues.
       * - `successLight`: filled with success color of reduced opacity.
       *    Should be used for indicating positive and successful statues.
       * - `warning`: filled with warning color.
       *    Should be used for bringing users' attention to potential upcoming problems or semi-success statuses.
       * - `warningLight`: filled with warning color of reduced opacity.
       *    Should be used for bringing users' attention to potential upcoming problems or semi-negative statuses.
       * - `destructive`: filled with destructive color.
       *    Should be used for indicating negative and unsuccessful statues.
       * - `destructiveLight`: filled with destructive color of reduced opacity.
       *    Should be used for indicating negative and unsuccessful statues.
       * - `outline`: bordered, transparent fill
       *
       * @default "default"
       */
      variant: {
        default:
          "border-transparent bg-neutral-solid text-neutral-on-solid shadow-sm hover:bg-neutral-solid-hover",
        secondary:
          "border-transparent bg-neutral-subtle text-neutral-text hover:bg-neutral-subtle-hover",
        success:
          "border-transparent bg-success-solid text-success-on-solid shadow-sm hover:bg-success-solid-hover focus-visible:ring-success-text",
        successLight:
          "border-transparent bg-success-subtle text-success-text focus-visible:ring-success-text",
        warning:
          "border-transparent bg-warning-solid text-warning-on-solid shadow-sm hover:bg-warning-solid-hover focus-visible:ring-warning-text",
        warningLight:
          "border-transparent bg-warning-subtle text-warning-text focus-visible:ring-warning-text",
        destructive:
          "border-transparent bg-danger-solid text-danger-on-solid shadow-sm hover:bg-danger-solid-hover focus-visible:ring-danger-text",
        destructiveLight:
          "border-transparent bg-danger-subtle text-danger-text focus-visible:ring-danger-text",
        outline: "text-foreground",
      },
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
      variant: "default",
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
 * // Different variants
 * <Badge variant="secondary">Secondary</Badge>
 * <Badge variant="destructive">Error</Badge>
 * <Badge variant="destructiveLight">Warning</Badge>
 * <Badge variant="outline">Outline</Badge>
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
  variant = "default",
  size = "sm",
  asChild,
  ...props
}: BadgeProps) => {
  const Component = asChild ? Slot.Root : "div";
  return (
    <Component
      data-slot="badge"
      data-variant={variant}
      data-size={size}
      className={cn(badgeVariance({ variant, size }), className)}
      {...props}
    />
  );
};
