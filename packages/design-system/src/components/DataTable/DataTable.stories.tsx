//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../Button";
import { DropdownMenuDeleteItem, DropdownMenuEditItem } from "../DropdownMenu";
import { DataTable } from "./DataTable";
import { dateColumn, dateTimeColumn } from "./DataTable.columns";
import {
  peopleColumns,
  peopleData,
  type Person,
  peopleColumn,
  columnHelper,
  visitColumnHelper,
  visitsData,
  type Visit,
} from "./DataTable.mocks";
import { RowDropdownMenu } from "./RowDropdownMenu";

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type Story = StoryObj<typeof DataTable<Person>>;

export const Default: Story = {
  args: {
    columns: peopleColumns,
    data: peopleData,
    entityName: "users",
    className: "m-5",
  },
};

export const Paginated: Story = {
  args: {
    ...Default.args,
    pageSize: 2,
  },
};

export const HeaderAction: Story = {
  args: {
    ...Default.args,
    header: (
      <Button className="ml-auto" size="sm">
        Action
      </Button>
    ),
  },
};

/**
 * Click on row.
 */
export const RowAction: Story = {
  args: {
    ...Default.args,
    tableView: {
      onRowClick: (person) => alert(`Clicked row: ${person.name}`),
    },
  },
};

/**
 * Presents some ready-to-use columns, like dateColumn and dateTimeColumn.
 */
export const PremadeColumns: Story = {
  args: {
    ...Default.args,
    columns: [
      peopleColumn.name,
      columnHelper.accessor("updatedAt", {
        header: "Date",
        cell: dateColumn,
      }),
      columnHelper.accessor("updatedAt", {
        header: "Date Time",
        cell: dateTimeColumn,
      }),
    ],
  },
};

/**
 * Row actions via RowDropdownMenu and the dropdown action items.
 */
export const RowDropdownActions: Story = {
  args: {
    ...Default.args,
    columns: [
      ...peopleColumns,
      columnHelper.display({
        id: "actions",
        header: "",
        cell: (props) => (
          <RowDropdownMenu itemName={props.row.original.name}>
            <DropdownMenuEditItem />
            <DropdownMenuDeleteItem />
          </RowDropdownMenu>
        ),
      }),
    ],
  },
};

/**
 * Custom view that replaces standard table view.
 */
export const CustomView = () => (
  <DataTable<Person>
    columns={peopleColumns}
    data={peopleData}
    entityName="users"
    className="m-5"
  >
    {({ rows }) => (
      <div className="grid grid-cols-3 gap-4 p-4">
        {rows.map((row) => {
          const person = row.original;
          return (
            <div key={row.id} className="flex flex-col border p-6">
              <h4 className="text-lg font-medium">{person.name}</h4>
              <span className="text-foreground-muted text-sm">
                {person.age} years old
              </span>
            </div>
          );
        })}
      </div>
    )}
  </DataTable>
);

export const Loading: Story = {
  args: {
    ...Default.args,
    data: [],
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    ...Default.args,
    data: [],
  },
};

export const CustomizedEmptyMessage: Story = {
  args: {
    ...Default.args,
    data: [],
    empty: {
      children: "Sorry, no users found. Please try again later.",
    },
  },
};

export const ErrorState: Story = {
  name: "Error",
  args: {
    ...Default.args,
    error: true,
  },
};

export const Minimal: Story = {
  args: {
    ...Default.args,
    minimal: true,
  },
};

export const NoBorder: Story = {
  args: {
    ...Default.args,
    bordered: false,
  },
};

/**
 * Demonstrates custom cell styling using `meta.cellClassName` on column definitions.
 * Includes both a static class applied to an entire column and a dynamic function
 * that computes classes per cell based on the cell value.
 */
export const CustomCellStyling: Story = {
  args: {
    ...Default.args,
    columns: [
      columnHelper.accessor("name", {
        header: "Name",
        id: "name",
        meta: { cellClassName: "font-bold" },
      }),
      columnHelper.accessor("age", {
        header: "Age",
        id: "age",
        meta: {
          cellClassName: (ctx) => {
            const age = ctx.getValue() as number;
            if (age < 18) return "bg-warning-subtle text-warning-text";
            if (age > 40) return "bg-danger-subtle text-danger-text";
            return "bg-success-subtle text-success-text";
          },
        },
      }),
    ],
  },
};

type VisitStory = StoryObj<typeof DataTable<Visit>>;

/**
 * Columns take their width from the `size`, `minSize`, and `maxSize` of their TanStack column definition, in pixels.
 * `size` is the preferred width, and the column never gets narrower than `minSize` or wider than `maxSize`.
 * Columns without sizes follow their content, like before.
 */
export const ColumnSizing: VisitStory = {
  args: {
    className: "m-5",
    entityName: "visits",
    data: visitsData,
    columns: [
      visitColumnHelper.accessor("participant", {
        header: "Participant",
        size: 120,
      }),
      visitColumnHelper.accessor("site", { header: "Site", minSize: 160 }),
      visitColumnHelper.accessor("notes", {
        header: "Notes",
        minSize: 200,
        maxSize: 320,
      }),
      visitColumnHelper.accessor("steps", { header: "Steps", size: 100 }),
    ],
  },
};

/**
 * `cellOverflow` controls what happens to content that is wider than its column.
 * `wrap` breaks long words, so the row grows instead of the column.
 * `truncate` keeps one line and cuts it off with an ellipsis.
 * Cut off cells show their whole text in a tooltip on hover and on keyboard focus.
 * Set it for the whole table with `tableView.cellOverflow`, or per column with `meta.cellOverflow`.
 */
export const CellOverflow: VisitStory = {
  args: {
    className: "m-5",
    entityName: "visits",
    data: visitsData,
    columns: [
      visitColumnHelper.accessor("participant", { header: "Participant" }),
      visitColumnHelper.accessor("contact", {
        header: "Contact (wrap)",
        maxSize: 200,
        meta: { cellOverflow: "wrap" },
      }),
      visitColumnHelper.accessor("notes", {
        header: "Notes (truncate)",
        maxSize: 280,
        meta: { cellOverflow: "truncate" },
      }),
      visitColumnHelper.accessor("steps", { header: "Steps" }),
    ],
  },
};

/**
 * `density: "compact"` reduces the row height.
 * Combined with `cellOverflow: "truncate"` for the whole table, every row stays one line high.
 */
export const Compact: VisitStory = {
  args: {
    className: "m-5",
    entityName: "visits",
    data: visitsData,
    tableView: { density: "compact", cellOverflow: "truncate" },
    columns: [
      visitColumnHelper.accessor("participant", { header: "Participant" }),
      visitColumnHelper.accessor("site", { header: "Site", maxSize: 160 }),
      visitColumnHelper.accessor("contact", { header: "Contact", size: 220 }),
      visitColumnHelper.accessor("notes", { header: "Notes", maxSize: 320 }),
      visitColumnHelper.accessor("steps", { header: "Steps" }),
    ],
  },
};
