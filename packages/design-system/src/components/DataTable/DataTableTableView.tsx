//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { flexRender, type RowData } from "@tanstack/react-table";
import { isFunction } from "es-toolkit";
import {
  type ComponentProps,
  type CSSProperties,
  type MouseEvent,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ToggleSortButton } from "@/components/DataTable/ToggleSortButton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/Table";
import {
  TooltipContent,
  TooltipPortal,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "@/components/Tooltip";
import { cn } from "@/utils/className";
import type { DataTableViewProps } from "./DataTable";
import type { DataTableCellOverflow } from "./DataTable.utils";

/**
 * Row height of the DataTable table view.
 * - `default`: regular cell padding.
 * - `compact`: reduced vertical cell padding and a lower header, to fit more rows on a screen.
 */
export type DataTableDensity = "default" | "compact";

export interface DataTableTableViewSpecificProps<Data extends RowData> {
  /**
   * Row event click handler. Row is clicked only if it passes {@link DataTableTableViewSpecificProps#isRowClicked|isRowClicked} check.
   */
  onRowClick?: (data: Data, event: MouseEvent) => void;
  /**
   * Determines whether a mouse event represents a valid row click.
   *
   * This function helps filter click events when table rows contain interactive elements
   * by allowing you to exclude clicks that have bubbled up from child elements.
   *
   * By default, it checks if the event's target is a "TD" HTML element or the row itself.
   * The row is the target when a focused row is activated with Enter or Space, so a custom function has to accept it too.
   */
  isRowClicked?: (event: MouseEvent) => boolean;
  /**
   * Controls the height of the rows.
   * See {@link DataTableDensity}.
   *
   * @default "default"
   */
  density?: DataTableDensity;
  /**
   * Controls how cells handle content that is wider than their column.
   * A column overrides it with `meta.cellOverflow`.
   * See {@link DataTableCellOverflow}.
   *
   * Without a value, cells keep the default table behavior.
   */
  cellOverflow?: DataTableCellOverflow;
}

/**
 * Default function to determine if a mouse event represents a valid row click.
 * Returns true if the clicked element is a table cell (TD),
 * or the row itself, which is the target when the row is activated with the keyboard.
 *
 * @param event - The mouse event to evaluate
 * @returns Whether the event should be treated as a row click
 */
const isRowClickedDefault = (event: MouseEvent) =>
  event.target === event.currentTarget ||
  (event.target as HTMLElement).tagName === "TD";

const ariaSortBySortDirection = {
  asc: "ascending",
  desc: "descending",
} as const;

interface ColumnSizes {
  size?: number;
  minSize?: number;
  maxSize?: number;
}

/**
 * Translates the sizes of a TanStack column definition, in pixels, to the width of its cells.
 * Returns no style for a column without sizes, so its width follows the content.
 */
const getColumnSizeStyle = (
  { size, minSize, maxSize }: ColumnSizes,
  cellOverflow?: DataTableCellOverflow,
): CSSProperties | undefined => {
  // The content of a cut off column claims no width, so the column prefers its widest allowed width instead.
  const width = size ?? (cellOverflow === "truncate" ? maxSize : undefined);
  if (width === undefined && minSize === undefined && maxSize === undefined)
    return undefined;
  return { width, minWidth: minSize, maxWidth: maxSize };
};

const cellOverflowClassName: Record<DataTableCellOverflow, string> = {
  wrap: "wrap-anywhere whitespace-normal",
  // Without a width of its own, the cell never widens its column: the width comes from the header cell alone.
  truncate: "max-w-0 truncate",
};

/**
 * Table cell that cuts its content off at one line.
 * A cell that is actually cut off can be focused, and shows its whole text in a tooltip on hover and on focus.
 */
const TruncatedTableCell = ({
  className,
  ...props
}: ComponentProps<typeof TableCell>) => {
  const cellRef = useRef<HTMLTableCellElement>(null);
  const [fullText, setFullText] = useState<string | null>(null);
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const isTruncated = fullText !== null;

  const measure = useCallback(() => {
    const cell = cellRef.current;
    if (!cell) return;
    // The state reflects a DOM measurement and must be synchronized after layout.
    setFullText(cell.scrollWidth > cell.clientWidth ? cell.textContent : null);
  }, []);

  // Runs after every render, because the content can change without resizing the cell.
  useLayoutEffect(measure);

  // Stable, so the observer is only created when the cell mounts.
  const observeResize = useCallback(
    (node: HTMLTableCellElement) => {
      cellRef.current = node;

      const observer = new ResizeObserver(measure);
      observer.observe(node);

      return () => {
        observer.disconnect();
        cellRef.current = null;
      };
    },
    [measure],
  );

  return (
    // Cells that are not cut off keep their tooltip closed, which would turn off the delay of a shared provider.
    <TooltipProvider>
      <TooltipRoot
        open={isTruncated && isTooltipOpen}
        onOpenChange={setIsTooltipOpen}
        delayDuration={0}
      >
        <TooltipTrigger asChild>
          <TableCell
            ref={observeResize}
            data-truncated={isTruncated || undefined}
            // Keyboard users reach the tooltip by focusing the cell.
            tabIndex={isTruncated ? 0 : undefined}
            className={cn(
              cellOverflowClassName.truncate,
              // Inset, so the neighbouring cells and the scroll container do not hide the ring.
              "focus-visible:ring-focus focus-visible:ring-2 focus-visible:outline-hidden focus-visible:ring-inset",
              className,
            )}
            {...props}
          />
        </TooltipTrigger>
        {/* A table row cannot contain the tooltip element. */}
        <TooltipPortal>
          <TooltipContent>{fullText}</TooltipContent>
        </TooltipPortal>
      </TooltipRoot>
    </TooltipProvider>
  );
};

interface DataTableTableViewProps<Data extends RowData>
  extends DataTableViewProps<Data>, DataTableTableViewSpecificProps<Data> {}

/**
 * Regular DataTable's TableView.
 * If no custom `children` is provided, this component is rendered by default.
 *
 * Renders a fully-featured table with headers, sortable columns, and row click handling.
 * Automatically applies proper styling and accessibility attributes to the table elements.
 *
 * Columns take their width from the `size`, `minSize`, and `maxSize` of their TanStack column definition, in pixels.
 * {@link DataTableTableViewSpecificProps#density|density} controls the row height
 * and {@link DataTableTableViewSpecificProps#cellOverflow|cellOverflow} wraps or cuts off content that is wider than its column.
 */
export const DataTableTableView = <Data extends RowData>({
  table,
  rows,
  onRowClick,
  isRowClicked = isRowClickedDefault,
  density = "default",
  cellOverflow: tableCellOverflow,
}: DataTableTableViewProps<Data>) => (
  <Table data-density={density}>
    <TableHeader>
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow key={headerGroup.id} isHoverable={false}>
          {headerGroup.headers.map((header) => {
            const columnDef = header.column.columnDef;
            const columnContent = header.isPlaceholder
              ? null
              : flexRender(columnDef.header, header.getContext());
            const sortDirection = header.column.getIsSorted();
            return (
              <TableHead
                key={header.id}
                aria-sort={
                  sortDirection
                    ? ariaSortBySortDirection[sortDirection]
                    : undefined
                }
                className={cn(density === "compact" && "h-9")}
                style={
                  // The width of a column group follows from its columns.
                  header.subHeaders.length > 0
                    ? undefined
                    : getColumnSizeStyle(
                        columnDef,
                        columnDef.meta?.cellOverflow ?? tableCellOverflow,
                      )
                }
              >
                {header.column.getCanSort() ? (
                  <ToggleSortButton header={header}>
                    {columnContent}
                  </ToggleSortButton>
                ) : (
                  columnContent
                )}
              </TableHead>
            );
          })}
        </TableRow>
      ))}
    </TableHeader>
    <TableBody>
      {rows.map((row) => (
        <TableRow
          key={row.id}
          data-state={row.getIsSelected() && "selected"}
          onClick={
            onRowClick
              ? (event) => {
                  if (isRowClicked(event)) {
                    onRowClick(row.original, event);
                  }
                }
              : undefined
          }
        >
          {row.getVisibleCells().map((cell) => {
            const columnDef = cell.column.columnDef;
            const meta = columnDef.meta;
            const context = cell.getContext();
            const cellClassName = isFunction(meta?.cellClassName)
              ? meta.cellClassName(context)
              : meta?.cellClassName;
            const cellOverflow = meta?.cellOverflow ?? tableCellOverflow;
            const Cell =
              cellOverflow === "truncate" ? TruncatedTableCell : TableCell;

            return (
              <Cell
                key={cell.id}
                className={cn(
                  density === "compact" && "py-2",
                  cellOverflow === "wrap" && cellOverflowClassName.wrap,
                  cellClassName,
                )}
                style={
                  cellOverflow === "truncate"
                    ? undefined
                    : getColumnSizeStyle(columnDef)
                }
              >
                {flexRender(columnDef.cell, context)}
              </Cell>
            );
          })}
        </TableRow>
      ))}
    </TableBody>
  </Table>
);
