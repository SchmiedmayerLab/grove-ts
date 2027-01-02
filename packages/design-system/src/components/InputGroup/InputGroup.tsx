//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, MouseEvent } from "react";
import { cn } from "@/utils/className";
import { Button, type ButtonProps } from "../Button";

export interface InputGroupProps extends ComponentProps<"div"> {}

/**
 * Wraps an {@link InputGroupInput} with addons such as icons, units, or buttons, and draws them as one field.
 * The group carries the border, the focus ring while its input has keyboard focus, and the invalid state while its input has `aria-invalid`.
 *
 * @example
 * ```tsx
 * <InputGroup>
 *   <InputGroupAddon>
 *     <Search />
 *   </InputGroupAddon>
 *   <InputGroupInput aria-label="Search participants" />
 * </InputGroup>
 * ```
 *
 * @example
 * ```tsx
 * <InputGroup>
 *   <InputGroupInput aria-label="Dose" inputMode="decimal" />
 *   <InputGroupAddon align="inline-end">
 *     <InputGroupText>mg</InputGroupText>
 *   </InputGroupAddon>
 * </InputGroup>
 * ```
 */
export const InputGroup = ({ className, ...props }: InputGroupProps) => (
  <div
    data-slot="input-group"
    role="group"
    className={cn(
      "group/input-group border-neutral-border bg-raised ring-offset-page relative flex h-10 w-full min-w-0 items-center rounded-md border text-sm",
      "has-[[data-slot=input-group-control]:focus-visible]:ring-focus has-[[data-slot=input-group-control]:focus-visible]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:ring-offset-2",
      "has-[[data-slot=input-group-control][aria-invalid=true]]:border-danger-solid has-[[data-slot=input-group-control][aria-invalid=true]:focus-visible]:ring-danger-text",
      "has-[[data-slot=input-group-control]:disabled]:cursor-not-allowed has-[[data-slot=input-group-control]:disabled]:opacity-50",
      "has-[>[data-align=inline-start]]:[&>[data-slot=input-group-control]]:pl-2 has-[>[data-align=inline-end]]:[&>[data-slot=input-group-control]]:pr-2",
      className,
    )}
    {...props}
  />
);

export const inputGroupAddonVariants = {
  /**
   * Side of the input the addon is placed on, regardless of its position among the children.
   * - `inline-start`: before the input.
   * - `inline-end`: after the input.
   *
   * @default "inline-start"
   */
  align: {
    "inline-start": "order-first pl-3 has-[>button]:pl-1.5",
    "inline-end": "order-last pr-3 has-[>button]:pr-1.5",
  },
};

export const inputGroupAddonVariance = cva(
  "text-foreground-muted flex h-full shrink-0 cursor-text items-center justify-center gap-2 select-none group-has-[[data-slot=input-group-control]:disabled]/input-group:cursor-not-allowed [&>svg:not([class*='size-'])]:size-4",
  {
    variants: inputGroupAddonVariants,
    defaultVariants: { align: "inline-start" },
  },
);

export interface InputGroupAddonProps
  extends ComponentProps<"div">, VariantProps<typeof inputGroupAddonVariance> {}

/**
 * Holds icons, text, or buttons at one side of an {@link InputGroup}.
 * Clicking the addon outside of a button focuses the input, like clicking a label.
 *
 * @example
 * ```tsx
 * <InputGroupAddon align="inline-end">
 *   <InputGroupText>bpm</InputGroupText>
 * </InputGroupAddon>
 * ```
 */
export const InputGroupAddon = ({
  className,
  align = "inline-start",
  onClick,
  ...props
}: InputGroupAddonProps) => {
  const focusInput = (event: MouseEvent<HTMLDivElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    const { currentTarget: addon, target } = event;
    if (!(target instanceof Element) || target.closest("button")) return;
    // React also bubbles clicks from portals, such as a menu opened by a button in the addon.
    if (!addon.contains(target)) return;
    addon.parentElement
      ?.querySelector<HTMLInputElement>("[data-slot=input-group-control]")
      ?.focus();
  };

  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariance({ align }), className)}
      onClick={focusInput}
      {...props}
    />
  );
};

/**
 * Text inside an {@link InputGroupAddon}, such as a unit or a prefix.
 *
 * @example
 * ```tsx
 * <InputGroupText>mg</InputGroupText>
 * ```
 */
export const InputGroupText = ({
  className,
  ...props
}: ComponentProps<"span">) => (
  <span
    data-slot="input-group-text"
    className={cn(
      "flex items-center gap-2 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      className,
    )}
    {...props}
  />
);

export interface InputGroupInputProps extends ComponentProps<"input"> {}

/**
 * The input of an {@link InputGroup}.
 * It has no border or focus ring of its own, because the group draws them.
 * Pass `aria-invalid` and labelling props here, for example by spreading `field` from `Field`.
 *
 * @example
 * ```tsx
 * <InputGroupInput type="email" placeholder="name@example.com" />
 * ```
 */
export const InputGroupInput = ({
  className,
  type = "text",
  ...props
}: InputGroupInputProps) => (
  <input
    data-slot="input-group-control"
    type={type}
    className={cn(
      "placeholder:text-foreground-muted h-full w-full min-w-0 flex-1 rounded-md bg-transparent px-3 py-2 text-sm outline-hidden disabled:cursor-not-allowed",
      className,
    )}
    {...props}
  />
);

export const inputGroupButtonVariants = {
  /**
   * Size of the button, which has to fit inside the input.
   * - `xs`: a small text button.
   * - `sm`: a larger text button.
   * - `icon-xs`: a small square button for an icon.
   * - `icon-sm`: a larger square button for an icon.
   *
   * @default "xs"
   */
  size: {
    xs: "h-6 gap-1 rounded-sm px-1.5 text-xs [&>svg:not([class*='size-'])]:size-3.5",
    sm: "h-8 gap-1.5 rounded-md px-2.5 text-sm [&>svg:not([class*='size-'])]:size-4",
    "icon-xs": "size-6 rounded-sm p-0 [&>svg:not([class*='size-'])]:size-3.5",
    "icon-sm": "size-8 rounded-md p-0 [&>svg:not([class*='size-'])]:size-4",
  },
};

export const inputGroupButtonVariance = cva(
  "focus-visible:ring-offset-raised shrink-0",
  {
    variants: inputGroupButtonVariants,
    defaultVariants: { size: "xs" },
  },
);

export interface InputGroupButtonProps
  extends
    Omit<ButtonProps, "size">,
    VariantProps<typeof inputGroupButtonVariance> {}

/**
 * A {@link Button} sized to fit into an {@link InputGroupAddon}, for actions like clearing the input or showing a password.
 * It is a ghost button of type `button` by default, so it does not submit the form.
 * Give icon buttons an `aria-label`.
 *
 * @example
 * ```tsx
 * <InputGroupAddon align="inline-end">
 *   <InputGroupButton size="icon-xs" aria-label="Clear search" onClick={clear}>
 *     <X />
 *   </InputGroupButton>
 * </InputGroupAddon>
 * ```
 */
export const InputGroupButton = ({
  className,
  variant = "ghost",
  size = "xs",
  ...props
}: InputGroupButtonProps) => (
  <Button
    variant={variant}
    size={null}
    data-size={size}
    className={cn(inputGroupButtonVariance({ size }), className)}
    {...props}
  />
);
