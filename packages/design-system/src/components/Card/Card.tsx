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

export const cardVariants = {};

export const cardVariance = cva(
  "rounded-md border bg-raised text-foreground shadow-xs",
  { variants: cardVariants },
);

export interface CardProps
  extends ComponentProps<"div">, VariantProps<typeof cardVariance> {
  asChild?: AsChildProp;
}

/**
 * Card component for displaying content in a contained, styled container.
 *
 * Cards are used to group related information and actions, providing a clear visual hierarchy.
 * Compose them from {@link CardHeader}, {@link CardTitle}, {@link CardDescription}, {@link CardContent}, and {@link CardFooter}.
 * Every part is optional, so a card can also wrap any custom layout.
 *
 * @example
 * ```tsx
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Card Title</CardTitle>
 *     <CardDescription>Card description</CardDescription>
 *   </CardHeader>
 *   <CardContent>Card content goes here</CardContent>
 *   <CardFooter>
 *     <Button>Save</Button>
 *   </CardFooter>
 * </Card>
 * ```
 *
 * @example
 * ```tsx
 * // Using asChild to render as a different element
 * <Card asChild>
 *   <article>Card content as an article</article>
 * </Card>
 * ```
 */
export const Card = ({ className, asChild, ...props }: CardProps) => {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="card"
      className={cn(cardVariance(), className)}
      {...props}
    />
  );
};

type CardHeaderProps = ComponentProps<"div">;

/**
 * Header component for {@link Card}.
 *
 * Provides consistent spacing and layout for card headers.
 * Typically contains a {@link CardTitle} and optionally other content like descriptions or actions.
 *
 * Children are laid out in a row.
 * A {@link CardDescription} placed directly inside the header is stacked under the title instead.
 *
 * @example
 * ```tsx
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Card Title</CardTitle>
 *     <CardDescription>Card description</CardDescription>
 *   </CardHeader>
 *   <CardContent>Card content</CardContent>
 * </Card>
 * ```
 *
 * @example
 * ```tsx
 * // Title and description next to an action
 * <CardHeader className="justify-between">
 *   <div>
 *     <CardTitle>Card Title</CardTitle>
 *     <CardDescription>Card description</CardDescription>
 *   </div>
 *   <Button size="sm">Action</Button>
 * </CardHeader>
 * ```
 */
export const CardHeader = ({ className, ...props }: CardHeaderProps) => (
  <header
    data-slot="card-header"
    className={cn(
      "mb-4 flex items-center gap-2 px-5 pt-4",
      "has-[>[data-slot=card-description]]:flex-col has-[>[data-slot=card-description]]:items-stretch has-[>[data-slot=card-description]]:gap-0",
      className,
    )}
    {...props}
  />
);

type CardTitleProps = ComponentProps<"p"> & {
  asChild?: AsChildProp;
};

/**
 * Title component for {@link CardHeader|card headers}.
 *
 * Provides consistent styling for card titles. Typically wrapped by {@link CardHeader}.
 *
 * @example
 * ```tsx
 * <CardHeader>
 *   <CardTitle>Settings</CardTitle>
 * </CardHeader>
 * ```
 */
export const CardTitle = ({ className, asChild, ...props }: CardTitleProps) => {
  const Comp = asChild ? Slot.Root : "h5";
  return (
    <Comp
      data-slot="card-title"
      className={cn("text-lg font-medium", className)}
      {...props}
    />
  );
};

/**
 * Top padding of {@link CardContent} and {@link CardFooter}: the card padding as the first element of the card, none after another element.
 * The position only sets a variable, and the padding itself is a regular utility class,
 * so every padding class passed as `className` replaces it, like `p-0` or `pt-2`.
 */
const cardPartPaddingTop =
  "pt-(--card-part-padding-top) [--card-part-padding-top:0px] first:[--card-part-padding-top:--spacing(5)]";

export interface CardDescriptionProps extends ComponentProps<"p"> {
  asChild?: AsChildProp;
}

/**
 * Description component for {@link Card|cards}.
 *
 * Renders secondary, muted text that explains the card or its title.
 * Typically placed under a {@link CardTitle} inside a {@link CardHeader}.
 *
 * @example
 * ```tsx
 * <CardHeader>
 *   <CardTitle>Notifications</CardTitle>
 *   <CardDescription>Choose what you want to be notified about.</CardDescription>
 * </CardHeader>
 * ```
 */
export const CardDescription = ({
  className,
  asChild,
  ...props
}: CardDescriptionProps) => {
  const Comp = asChild ? Slot.Root : "p";
  return (
    <Comp
      data-slot="card-description"
      className={cn("text-foreground-muted text-sm", className)}
      {...props}
    />
  );
};

export interface CardContentProps extends ComponentProps<"div"> {
  asChild?: AsChildProp;
}

/**
 * Content section of a {@link Card}.
 *
 * Provides the standard card padding on the sides and at the bottom.
 * The top padding is only added when the content is the first element of the card,
 * so it stays evenly spaced after a {@link CardHeader} or another content section.
 * Padding classes passed as `className` replace these defaults.
 *
 * @example
 * ```tsx
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Enrollment</CardTitle>
 *   </CardHeader>
 *   <CardContent>184 of 240 participants enrolled.</CardContent>
 * </Card>
 * ```
 *
 * @example
 * ```tsx
 * // Custom layout that spans the whole card width
 * <CardContent className="p-0">
 *   <Table />
 * </CardContent>
 * ```
 */
export const CardContent = ({
  className,
  asChild,
  ...props
}: CardContentProps) => {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="card-content"
      className={cn("px-5 pb-5", cardPartPaddingTop, className)}
      {...props}
    />
  );
};

export interface CardFooterProps extends ComponentProps<"div"> {
  asChild?: AsChildProp;
  /**
   * Separates the footer from the rest of the card with a border.
   *
   * @default false
   */
  separated?: boolean;
}

/**
 * Footer component for {@link Card}.
 *
 * Lays out card actions, like buttons, in a row with consistent spacing.
 * Actions start at the leading edge; pass `justify-end` or `justify-between` to align them differently.
 * Like {@link CardContent}, it relies on the preceding element for the space above it, unless it is {@link CardFooterProps#separated|separated}.
 *
 * Renders a `div`, because a `footer` element outside of sectioning content is announced as a page landmark.
 * Use `asChild` to render a different element.
 *
 * @example
 * ```tsx
 * <Card>
 *   <CardContent>Card content</CardContent>
 *   <CardFooter>
 *     <Button>Save</Button>
 *     <Button variant="outline">Cancel</Button>
 *   </CardFooter>
 * </Card>
 * ```
 *
 * @example
 * ```tsx
 * // Separated from the content, with actions at the end
 * <CardFooter separated className="justify-end">
 *   <Button>Save</Button>
 * </CardFooter>
 * ```
 */
export const CardFooter = ({
  className,
  asChild,
  separated = false,
  ...props
}: CardFooterProps) => {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-2",
        separated ? "border-t px-5 py-4" : ["px-5 pb-5", cardPartPaddingTop],
        className,
      )}
      {...props}
    />
  );
};
