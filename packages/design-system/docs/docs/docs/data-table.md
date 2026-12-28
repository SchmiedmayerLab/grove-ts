---
sidebar_position: 3
sidebar_label: "DataTable"
---

# DataTable and TanStack Table

`DataTable` is built on [TanStack Table v9](https://tanstack.com/table/latest).
Its props, view props, and helpers use TanStack Table types, so applications that import TanStack Table themselves must use version 9 as well.
TanStack Table v8 types are not compatible with v9 types.

## Defining columns

Every DataTable uses the same feature set, exported as `dataTableFeatures`, with its type `DataTableFeatures`.
TanStack Table v9 types take this feature set as their first generic argument.
`createDataTableColumnHelper` creates a column helper that is already bound to it:

```tsx
import {
  createDataTableColumnHelper,
  DataTable,
  dateColumn,
} from "@schmiedmayerlab/grove-design-system";

interface User {
  name: string;
  age: number;
  createdAt: Date;
}

const columnHelper = createDataTableColumnHelper<User>();

const columns = [
  columnHelper.accessor("name", { header: "Name" }),
  columnHelper.accessor("age", { header: "Age" }),
  columnHelper.accessor("createdAt", { header: "Created", cell: dateColumn }),
];

export const UsersTable = ({ users }: { users: User[] }) => (
  <DataTable columns={columns} data={users} entityName="users" />
);
```

`createDataTableColumnHelper<User>()` is equivalent to `createColumnHelper<DataTableFeatures, User>()` from `@tanstack/react-table`.
Columns of different value types can be mixed in one array.
Wrap them with `columnHelper.columns([...])` when the array is used outside of `DataTable` and its value types should stay inferred.
Also wrap exported column arrays in packages that emit declarations, otherwise TypeScript reports that their inferred type cannot be named.
Rows must be objects or arrays, as required by the v9 `RowData` type.

## Features

`dataTableFeatures` registers every stock TanStack Table feature,
so all table, row, column, and cell APIs are available in columns and custom views.
It also registers the client-side filtering, sorting, and pagination row models,
every built-in filter and sort function under its TanStack name, and the `fuzzy` filter used for global search.
That makes `auto` and string references like `filterFn: "startsWith"` resolve, including `inDateRange`, which `auto` picks for date columns.

Pass custom filter and sort functions to column definitions directly, like `filterFn: matchesStatus`.
To replace a row model or a registered function for one table, spread `dataTableFeatures` and pass the result as `features`:

```tsx
import { dataTableFeatures } from "@schmiedmayerlab/grove-design-system";
import { tableFeatures } from "@tanstack/react-table";

const features = tableFeatures({
  ...dataTableFeatures,
  filterFns: {
    ...dataTableFeatures.filterFns,
    includesString: myIncludesString,
  },
});
```

## Column and row sizing

The table view sizes columns from the TanStack column definition, so there is no separate sizing model.
`size`, `minSize`, and `maxSize` are widths in pixels, set on a column or for all columns with `defaultColumn`:

```tsx
const columns = [
  columnHelper.accessor("participant", { header: "Participant", size: 120 }),
  columnHelper.accessor("site", { header: "Site", minSize: 160 }),
  columnHelper.accessor("notes", {
    header: "Notes",
    minSize: 200,
    maxSize: 320,
  }),
];

<DataTable columns={columns} data={visits} defaultColumn={{ minSize: 80 }} />;
```

- `size` is the preferred width of the column.
- `minSize` is the width the column never gets narrower than.
- `maxSize` is the widest the content can make the column.

Columns without sizes follow their content, as before; the TanStack default size of 150 is not applied.
The table still fills its container and uses the browser's automatic table layout.
A column gets wider than its `size` when its content cannot shrink to it, and columns share the width that is left over when the container is wider than all of them need.
When the columns do not fit the container, the table scrolls horizontally.
`column.getSize()` and the other TanStack size APIs keep working for custom views.

`cellOverflow` controls what happens to content that is wider than its column:

| Value        | Behavior                                                                        |
| ------------ | ------------------------------------------------------------------------------- |
| not set      | The content wraps between words, and words that do not fit widen the column.    |
| `"wrap"`     | The content wraps and long words break, so the row grows instead of the column. |
| `"truncate"` | The content stays on one line and is cut off with an ellipsis.                  |

Set it for the whole table with `tableView`, or for one column with `meta.cellOverflow`, which wins over the table:

```tsx
const columns = [
  columnHelper.accessor("contact", {
    header: "Contact",
    maxSize: 200,
    meta: { cellOverflow: "wrap" },
  }),
  columnHelper.accessor("notes", {
    header: "Notes",
    maxSize: 280,
    meta: { cellOverflow: "truncate" },
  }),
];

<DataTable
  columns={columns}
  data={visits}
  tableView={{ density: "compact", cellOverflow: "truncate" }}
/>;
```

The content of a truncating column does not influence its width.
The column takes its `size`, or its `maxSize` without one, shrinks down to `minSize` in a narrow container, and is as wide as its header without any size.
A cell that is actually cut off shows its whole text in a tooltip on hover and on keyboard focus, and only those cells are part of the tab order.
Custom cell renderers keep working with both values; the tooltip shows the text content of the cell.

`tableView.density` controls the row height.
`"compact"` reduces the vertical padding of cells and the height of the header to fit more rows on a screen.

## Clickable rows

`tableView.onRowClick` makes rows clickable, with the mouse and with Enter and Space on a focused row:

```tsx
<DataTable
  columns={columns}
  data={participants}
  tableView={{ onRowClick: (participant) => openParticipant(participant) }}
/>
```

The event carries the modifier keys, so a handler that opens a new tab on Ctrl+click does the same on Ctrl+Enter.
Links, buttons and form controls inside a row, and menus opened from it, do not activate the row.
A custom `isRowClicked` must accept `event.target === event.currentTarget` too, otherwise it filters out the keyboard.

Screen readers announce the row as a row, not as a button.
When a row leads to a page, also render a link to that page in the first cell.

## State

DataTable keeps its own table state unless a slice is controlled.
To control a slice, pass it in `state` together with its change callback, like `state={{ sorting }}` with `onSortingChange={setSorting}`.
The global search is part of the table state, so it can be controlled with `state.globalFilter` and `onGlobalFilterChange`.
`pageSize` is merged into `initialState.pagination`.

Custom views, headers, and cells receive the v9 table instance.
Read its state with `table.store.state` instead of `table.getState()`.
Call row, column, and cell methods on the object, like `row.getValue("name")`, instead of destructuring them.
