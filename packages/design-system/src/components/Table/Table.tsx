//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { ComponentProps } from "react";
import { cn } from "@/utils/className";

/**
 * Table primitives for creating Table UI. For ready table component, use DataTable.
 */
export const Table = ({ className, ...props }: ComponentProps<"table">) => (
  <div data-slot="table-wrapper" className="relative w-full overflow-auto">
    <table
      data-slot="table"
      className={cn("w-full caption-bottom text-sm", className)}
      {...props}
    />
  </div>
);

/**
 * Styled `thead` element.
 */
export const TableHeader = ({
  className,
  ...props
}: ComponentProps<"thead">) => (
  <thead
    data-slot="table-header"
    className={cn("**:[tr]:border-b", className)}
    {...props}
  />
);

/**
 * Styled `tbody` element.
 */
export const TableBody = ({ className, ...props }: ComponentProps<"tbody">) => (
  <tbody
    data-slot="table-body"
    className={cn("**:[tr:last-child]:border-0", className)}
    {...props}
  />
);

/**
 * Styled `tfoot` element.
 */
export const TableFooter = ({
  className,
  ...props
}: ComponentProps<"tfoot">) => (
  <tfoot
    data-slot="table-footer"
    className={cn(
      "bg-neutral-subtle/50 border-t font-medium last:*:[tr]:border-b-0",
      className,
    )}
    {...props}
  />
);

export interface TableRowProps extends ComponentProps<"tr"> {
  /**
   * Adds hover styles.
   *
   * @default true
   */
  isHoverable?: boolean;
}

/**
 * Styled `tr` element. Adds proper focus and tab index when `onClick` is provided.
 */
export const TableRow = ({
  className,
  onClick,
  isHoverable = true,
  ...props
}: TableRowProps) => (
  <tr
    data-slot="table-row"
    className={cn(
      "data-[state=selected]:bg-neutral-subtle border-b transition",
      isHoverable && "hover:bg-neutral-subtle/50",
      onClick &&
        "focus-visible:bg-neutral-subtle/50 focus-visible:outline-focus cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2",
      className,
    )}
    onClick={onClick}
    {...(onClick ? { tabIndex: 0 } : undefined)}
    {...props}
  />
);

/**
 * Styled `th` element.
 */
export const TableHead = ({ className, ...props }: ComponentProps<"th">) => (
  <th
    data-slot="table-head"
    className={cn(
      "text-foreground-muted h-12 px-4 text-left align-middle font-medium has-[[role=checkbox]]:pr-0",
      className,
    )}
    {...props}
  />
);

/**
 * Styled `td` element.
 */
export const TableCell = ({ className, ...props }: ComponentProps<"td">) => (
  <td
    data-slot="table-cell"
    className={cn(
      "p-4 text-left align-middle has-[[role=checkbox]]:pr-0",
      className,
    )}
    {...props}
  />
);

/**
 * Styled `caption` element.
 * Names the {@link Table} for screen readers and shows the name below it.
 * Render it as the first child of the {@link Table}.
 * Pass `className="sr-only"` to hide it and keep it for screen readers.
 *
 * @example
 * ```tsx
 * <Table>
 *   <TableCaption>Upcoming visits</TableCaption>
 *   <TableHeader>…</TableHeader>
 *   <TableBody>…</TableBody>
 * </Table>
 * ```
 */
export const TableCaption = ({
  className,
  ...props
}: ComponentProps<"caption">) => (
  <caption
    data-slot="table-caption"
    className={cn("text-foreground-muted mt-4 text-sm", className)}
    {...props}
  />
);
