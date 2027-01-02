//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { ComponentProps, KeyboardEvent, MouseEvent } from "react";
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

const interactiveElementSelector =
  "a, button, input, select, textarea, label, summary";

/**
 * Tells whether a click belongs to the row and not to a control inside it.
 * React also passes on clicks from portals, like the items of a menu opened in a cell, which are outside of the row element.
 */
const isClickOnRow = (event: MouseEvent<HTMLTableRowElement>) => {
  const target = event.target as Element;
  return (
    event.currentTarget.contains(target) &&
    !target.closest(interactiveElementSelector)
  );
};

/**
 * Activates a clickable row with Enter and Space, like a button.
 * Keys pressed on an element inside the row, like a link or a button in a cell, keep their own behavior.
 */
const activateRowWithKeyboard = (event: KeyboardEvent<HTMLTableRowElement>) => {
  if (event.target !== event.currentTarget) return;
  if (event.key !== "Enter" && event.key !== " ") return;
  // Prevents the page from scrolling on Space.
  event.preventDefault();
  // A held key would otherwise activate the row again and again.
  if (event.repeat) return;
  // Keeps the modifier keys, so handlers can, for example, open a new tab on Ctrl+Enter as on Ctrl+click.
  event.currentTarget.dispatchEvent(
    new window.MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      altKey: event.altKey,
      ctrlKey: event.ctrlKey,
      metaKey: event.metaKey,
      shiftKey: event.shiftKey,
    }),
  );
};

/**
 * Styled `tr` element.
 *
 * With `onClick`, the row joins the tab order, shows a focus ring,
 * and calls `onClick` when it is focused and Enter or Space is pressed.
 * The keyboard activation dispatches a click on the row element with the modifier keys of the key press,
 * so `onClick` receives a mouse event whose target is the row.
 * Links, buttons, and form controls inside the row keep their own clicks and keys and do not call `onClick`.
 */
export const TableRow = ({
  className,
  onClick,
  onKeyDown,
  isHoverable = true,
  ...props
}: TableRowProps) => (
  <tr
    data-slot="table-row"
    className={cn(
      "data-[state=selected]:bg-neutral-subtle border-b transition",
      isHoverable && "hover:bg-neutral-subtle/50",
      // An inset outline, so the scroll container of the table does not cut it off.
      onClick &&
        "focus-visible:bg-neutral-subtle/50 focus-visible:outline-focus cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2",
      className,
    )}
    onClick={
      onClick
        ? (event) => {
            if (isClickOnRow(event)) onClick(event);
          }
        : undefined
    }
    onKeyDown={
      onClick
        ? (event) => {
            onKeyDown?.(event);
            if (!event.defaultPrevented) activateRowWithKeyboard(event);
          }
        : onKeyDown
    }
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
