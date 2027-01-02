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
  "inline-flex items-center justify-center border transition focus-ring focus-visible:ring-intent-focus disabled:pointer-events-none disabled:opacity-50 interactive:cursor-pointer interactive:active:scale-95",
  {
    variants: {
      /**
       * Controls the visual style of the badge, in the colors of its `intent`.
       * - `solid`: filled.
       * - `subtle`: quiet fill.
       * - `outline`: bordered, transparent fill.
       *
       * Hover colors only apply to interactive badges, see {@link BadgeProps#interactive|interactive}.
       *
       * @default "solid"
       */
      variant: {
        solid:
          "border-transparent bg-intent-solid text-intent-on-solid shadow-sm interactive:hover:bg-intent-solid-hover",
        subtle:
          "border-transparent bg-intent-subtle text-intent-text interactive:hover:bg-intent-subtle-hover",
        outline:
          "border-intent-border text-intent-text interactive:hover:bg-intent-subtle",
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
  /**
   * Controls the pointer cursor and the hover and pressed feedback.
   *
   * By default, a badge is interactive when it has an `onClick` handler,
   * or when it is rendered as a link or an enabled button with {@link BadgeProps#asChild|asChild}.
   * Every other badge is a static label.
   * Pass `true` or `false` to override the default.
   *
   * The keyboard focus ring shows on every badge that can receive focus.
   * A `div` with a click handler cannot, so render a `button` or a link with `asChild` for actions that keyboard users need.
   */
  interactive?: boolean;
}

/**
 * A status descriptor for UI elements.
 * Badges are used to highlight an item's status for quick recognition.
 *
 * A badge is a static label by default and shows no hover feedback.
 * It becomes {@link BadgeProps#interactive|interactive} with a click handler, or as a link or a button rendered with `asChild`.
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
 * // Interactive badge, rendered as a button
 * <Badge asChild>
 *   <button type="button" onClick={clearFilter}>Clear filter</button>
 * </Badge>
 * ```
 *
 * @example
 * ```tsx
 * // Interactive badge, rendered as a link
 * <Badge variant="outline" asChild>
 *   <a href="/studies?status=active">Active</a>
 * </Badge>
 * ```
 */
export const Badge = ({
  className,
  variant = "solid",
  intent = "neutral",
  size = "sm",
  asChild,
  interactive,
  onClick,
  ...props
}: BadgeProps) => {
  const Component = asChild ? Slot.Root : "div";
  // Links and buttons are matched by the `interactive` variant in CSS, so the children need no inspection.
  const isInteractive = interactive ?? (onClick ? true : undefined);
  return (
    <Component
      data-slot="badge"
      data-variant={variant}
      data-intent={intent}
      data-size={size}
      data-interactive={isInteractive}
      className={cn(badgeVariance({ variant, intent, size }), className)}
      onClick={onClick}
      {...props}
    />
  );
};
