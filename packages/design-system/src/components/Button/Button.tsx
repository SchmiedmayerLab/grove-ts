//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { intents } from "@/theme/intents";
import { useSelectionIntent } from "@/theme/selectionIntent";
import { cn } from "@/utils/className";
import type { AsChildProp } from "@/utils/misc";
import { ButtonPending } from "./ButtonPending";

export const buttonVariants = {
  /**
   * Controls the visual style of the button, in the colors of its `intent`.
   * - `solid`: filled.
   *   Should be used for indicating the main action.
   * - `subtle`: quiet fill.
   *   Should be used for indicating secondary action.
   * - `outline`: bordered, transparent fill.
   *    Can be used for additional controls, icon buttons.
   * - `ghost`: no styles applied, unless hovered.
   *   Can be used for additional controls, icon buttons.
   * - `link`: just a regular text with underline on hover.
   *
   * @default "solid"
   */
  variant: {
    solid: "bg-intent-solid text-intent-on-solid hover:bg-intent-solid-hover",
    subtle: "bg-intent-subtle text-intent-text hover:bg-intent-subtle-hover",
    outline:
      "border border-intent-border text-intent-text hover:bg-intent-subtle",
    ghost: "text-intent-text hover:bg-intent-subtle",
    link: "text-intent-text underline-offset-4 hover:underline",
  },
  /**
   * Controls the meaning of the button, and with it the color.
   * - `neutral`: every action without a special meaning.
   * - `brand`: actions that promote the application.
   * - `success`: positive actions.
   * - `warning`: actions that need the user's attention.
   * - `danger`: negative and destructive actions.
   * - `info`: links and information.
   *
   * @default The `defaultIntent` of `GroveProvider` for the `solid` variant, "info" for `link`, "neutral" otherwise
   */
  intent: intents,
  /**
   * Affects height, font size, padding, radius and gap.
   * - `xs`
   * - `sm`
   * - `default`
   * - `lg`
   * - `round`: useful for round buttons with icons.
   *   No size or padding applied, provide through className.
   *
   * @default "default"
   */
  size: {
    xs: "h-6 text-xs px-2 py-1 rounded-md gap-1",
    sm: "h-9 rounded-md px-3 gap-2",
    default: "h-10 px-4 py-2 rounded-md gap-2",
    lg: "h-11 rounded-md px-8 gap-2.5",
    round: "rounded-full",
  },
};

export const buttonVariance = cva(
  "inline-flex items-center justify-center whitespace-nowrap transition focus-ring focus-visible:ring-intent-focus disabled:pointer-events-none disabled:opacity-50",
  {
    variants: buttonVariants,
    compoundVariants: [
      {
        variant: ["solid", "subtle", "outline", "ghost"],
        intent: undefined,
        className: intents.neutral,
      },
      { variant: "link", intent: undefined, className: intents.info },
    ],
    defaultVariants: {
      variant: "solid",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends ComponentProps<"button">, VariantProps<typeof buttonVariance> {
  asChild?: AsChildProp;
  /**
   * Shows loader over button, maintaining its width.
   * Use for visualizing mutation or form submission loading states.
   *
   * While pending, the button keeps its accessible name and its focus,
   * reports `aria-busy` and `aria-disabled`, and ignores activation:
   * click handlers do not run, a submit button does not submit its form, and a link does not navigate.
   * A `DropdownMenuTrigger` around it still opens its menu, unless the trigger is `disabled`.
   *
   * @default undefined
   */
  isPending?: boolean;
}

/**
 * Ignores the activation of a pending button, by mouse or keyboard.
 * Runs in the capture phase, so neither the click handlers of the button and its content nor the default action run.
 */
const preventPendingActivation = (event: MouseEvent<HTMLElement>) => {
  event.preventDefault();
  event.stopPropagation();
};

/**
 * Button component for user interactions with multiple style variants and sizes.
 *
 * Can render as other elements via {@link ButtonProps#asChild|asChild} prop to apply button styles to custom components.
 * Supports loading state through {@link ButtonProps#isPending|isPending} prop.
 *
 * @example
 * ```tsx
 * // Main action
 * <Button>Click me</Button>
 * ```
 *
 * @example
 * ```tsx
 * // Style and meaning combined
 * <Button variant="outline" intent="danger">Remove</Button>
 * ```
 *
 * @example
 * ```tsx
 * // Secondary loading button
 * <Button variant="subtle" isPending>Something</Button>
 * ```
 *
 * @example
 * ```tsx
 * // Link styled as a button
 * <Button asChild>
 *   <a href="/somewhere">Visit</a>
 * </Button>
 * ```
 */
export const Button = ({
  className,
  variant = "solid",
  intent: intentProp,
  size = "default",
  asChild,
  type,
  isPending,
  children,
  onClickCapture,
  ...props
}: ButtonProps) => {
  const solidIntent = useSelectionIntent();
  const getDefaultIntent = () => {
    if (variant === "solid") return solidIntent;
    return variant === "link" ? "info" : "neutral";
  };
  const intent = intentProp ?? getDefaultIntent();
  const Comp = asChild ? Slot.Root : "button";
  const renderContent = (content: ReactNode) =>
    isPending === undefined ? (
      content
    ) : (
      <ButtonPending size={size} isPending={isPending}>
        {content}
      </ButtonPending>
    );
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-intent={intent}
      data-size={size}
      className={cn(buttonVariance({ variant, intent, size }), className)}
      type={asChild ? type : (type ?? "button")}
      // Unlike `disabled`, keeps the button focusable, so keyboard focus is not lost while it is pending.
      aria-busy={isPending ? true : undefined}
      aria-disabled={isPending ? true : undefined}
      {...props}
      onClickCapture={isPending ? preventPendingActivation : onClickCapture}
    >
      {/* With `asChild`, the spinner and the content are rendered inside the child element. */}
      <Slot.Slottable child={children}>{renderContent}</Slot.Slottable>
    </Comp>
  );
};
