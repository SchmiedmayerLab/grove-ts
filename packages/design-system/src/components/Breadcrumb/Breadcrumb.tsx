//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { ChevronRight, MoreHorizontal } from "lucide-react";
import { Slot } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/DropdownMenu";
import { useGroveContext } from "@/GroveProvider";
import { useGroveTranslations } from "@/messages/messages";
import { cn } from "@/utils/className";
import type { AsChildProp } from "@/utils/misc";

const defaultBreadcrumbSeparator = <ChevronRight />;

/**
 * Container for Breadcrumbs component.
 *
 * Can be used to construct complete Breadcrums UI.
 * For batteries-included Breadcrumbs component - use {@link Breadcrumbs} instead.
 */
export const BreadcrumbsRoot = ({ ...props }: ComponentProps<"nav">) => {
  const t = useGroveTranslations();
  return (
    <nav data-slot="breadcrumb" aria-label={t("breadcrumb.label")} {...props} />
  );
};

/**
 * List wrapper for breadcrumb items.
 */
export const BreadcrumbList = ({
  className,
  ...props
}: ComponentProps<"ol">) => (
  <ol
    data-slot="breadcrumb-list"
    className={cn(
      "text-foreground-muted flex flex-wrap items-center gap-1 text-sm break-words sm:gap-2",
      className,
    )}
    {...props}
  />
);

/**
 * Container for any breadcrumb list item: link, page or separator with menu.
 */
export const BreadcrumbItem = ({
  className,
  ...props
}: ComponentProps<"li">) => (
  <li
    data-slot="breadcrumb-item"
    className={cn("inline-flex items-center gap-1.5", className)}
    {...props}
  />
);

type BreadcrumbLinkProps = ComponentProps<"a"> & {
  asChild?: AsChildProp;
};

/**
 * Interactive Breadcrumb link. Used for non-active breadcrumbs.
 */
export const BreadcrumbLink = ({
  asChild,
  className,
  ...props
}: BreadcrumbLinkProps) => {
  const {
    router: { Link },
  } = useGroveContext();
  const Comp = asChild ? Slot.Root : Link;

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn(
        "focus-ring hover:text-foreground rounded-sm transition",
        className,
      )}
      {...props}
    />
  );
};

/**
 * Currently active page.
 */
export const BreadcrumbPage = ({
  className,
  ...props
}: ComponentProps<"span">) => (
  <span
    data-slot="breadcrumb-page"
    role="link"
    aria-disabled="true"
    aria-current="page"
    className={cn("text-foreground font-normal", className)}
    {...props}
  />
);

/**
 * Breadcrumb separator component that visually separates breadcrumb items.
 *
 * @example
 * ```tsx
 * <BreadcrumbSeparator>
 *   <CustomIcon />
 * </BreadcrumbSeparator>
 * ```
 */
export const BreadcrumbSeparator = ({
  children = defaultBreadcrumbSeparator,
  className,
  ...props
}: ComponentProps<"li">) => (
  <li
    data-slot="breadcrumb-separator"
    role="presentation"
    aria-hidden="true"
    className={cn("opacity-60 *:[svg]:size-3.5", className)}
    {...props}
  >
    {children}
  </li>
);

/**
 * Ellipsis component for Breadcrumbs.
 *
 * Used to indicate truncated breadcrumb items when there are too many to display.
 * Often used as a dropdown trigger to reveal hidden breadcrumb items.
 * Includes proper accessibility attributes to ensure it's correctly presented to assistive technologies.
 *
 * @example
 * ```tsx
 * <BreadcrumbItem>
 *   <BreadcrumbEllipsis />
 * </BreadcrumbItem>
 * ```
 */
export const BreadcrumbEllipsis = ({
  className,
  ...props
}: ComponentProps<"span">) => {
  const t = useGroveTranslations();
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex items-center justify-center size-4", className)}
      {...props}
    >
      <MoreHorizontal className="size-4" />
      <span className="sr-only">{t("breadcrumb.more")}</span>
    </span>
  );
};

interface BreadcrumbCompleteItemProps {
  isActive: boolean;
  label: ReactNode;
  href: string;
}

/**
 * Complete breadcrumb item component used internally by the Breadcrumbs component.
 *
 * Renders either an active page or a link based on the isActive prop.
 * Automatically handles proper truncation for mobile and desktop views.
 * Includes a separator after non-active items.
 *
 * @internal
 */
const BreadcrumbCompleteItem = ({
  href,
  isActive,
  label,
}: BreadcrumbCompleteItemProps) => {
  const {
    router: { Link },
  } = useGroveContext();
  return (
    <>
      <BreadcrumbItem>
        {isActive ? (
          <BreadcrumbPage className="max-w-25 truncate md:max-w-none">
            {label}
          </BreadcrumbPage>
        ) : (
          <BreadcrumbLink asChild className="max-w-25 truncate md:max-w-none">
            <Link href={href}>{label}</Link>
          </BreadcrumbLink>
        )}
      </BreadcrumbItem>
      {!isActive && <BreadcrumbSeparator />}
    </>
  );
};

interface BreadcrumbsProps {
  breadcrumbs: Array<{ href: string; label: ReactNode }>;
  /**
   * Represents the maximum number of breadcrumb elements to display.
   * Any breadcrumbs beyond this number will be hidden behind a dropdown.
   * The `breadcrumb.toggleMenu` message of `GroveProvider` names the button that opens it.
   * @range [2, Infinity]
   * @default 3
   */
  maxToDisplay?: number;
}

/**
 * Breadcrumbs component that provides a complete breadcrumbs UI, based on links.
 *
 * It composes smaller atomic breadcrumbs elements, which can be reused to create your own composition of Breadcrumbs.
 *
 * The component automatically handles:
 * - Displaying the first and last breadcrumbs
 * - Truncating middle breadcrumbs into a dropdown when exceeding maxToDisplay
 * - Proper navigation using the configured router
 * - Accessibility attributes
 *
 * @example
 * ```tsx
 * <Breadcrumbs
 *   breadcrumbs={[
 *     { label: "Home", href: "/" },
 *     { label: "Products", href: "/products" },
 *     { label: "Current Page", href: "/products/current" }
 *   ]}
 * />
 * ```
 */
export const Breadcrumbs = ({
  breadcrumbs,
  maxToDisplay = 3,
}: BreadcrumbsProps) => {
  const t = useGroveTranslations();
  const {
    router: { Link },
  } = useGroveContext();
  const firstBreadcrumb = breadcrumbs.at(0);
  const hasTruncatedBreadcrumbs = breadcrumbs.length > maxToDisplay;
  const remainingBreadcrumbs = hasTruncatedBreadcrumbs
    ? breadcrumbs.slice(-maxToDisplay + 1)
    : breadcrumbs.slice(1, maxToDisplay);

  return (
    <BreadcrumbsRoot>
      <BreadcrumbList>
        {firstBreadcrumb && (
          <BreadcrumbCompleteItem
            {...firstBreadcrumb}
            isActive={breadcrumbs.length === 1}
          />
        )}
        {hasTruncatedBreadcrumbs && (
          <>
            <BreadcrumbItem>
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label={t("breadcrumb.toggleMenu")}
                  className="focus-ring rounded-sm"
                >
                  <BreadcrumbEllipsis />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {breadcrumbs.slice(1, -maxToDisplay + 1).map((breadcrumb) => (
                    <DropdownMenuItem key={breadcrumb.href} asChild>
                      <Link href={breadcrumb.href}>{breadcrumb.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        )}
        {remainingBreadcrumbs.map((breadcrumb, index) => (
          <BreadcrumbCompleteItem
            key={breadcrumb.href}
            {...breadcrumb}
            isActive={index === remainingBreadcrumbs.length - 1}
          />
        ))}
      </BreadcrumbList>
    </BreadcrumbsRoot>
  );
};
