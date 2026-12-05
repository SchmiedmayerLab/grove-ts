//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  constructFilterFn,
  type SortingState,
  tableFeatures,
} from "@tanstack/react-table";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { vitest } from "vitest";
import { formatDate, formatDateTime } from "@/utils/date";
import {
  createDataTableColumnHelper,
  DataTable,
  dataTableFeatures,
  dateColumn,
  dateTimeColumn,
} from ".";
import {
  columnHelper,
  peopleColumn,
  peopleColumns,
  peopleData,
} from "./DataTable.mocks";

describe("DataTable", () => {
  const getTBody = () => {
    const tBody = screen.getByRole("table").querySelector("tbody");
    if (!tBody) throw new Error("Expected the data table body to exist");
    return tBody;
  };

  const getRows = () => within(getTBody()).getAllByRole("row");

  const expectNamesInGivenOrder = (data: typeof peopleData) =>
    getRows().forEach((row, index) => {
      const name = data.at(index)?.name;
      expect(name).toBeDefined();
      const cellColumn = within(row).getByRole("cell", { name });
      expect(cellColumn).toBeInTheDocument();
    });

  const queryEmptyState = () => {
    // Regex because text is broken with elements
    return screen.queryByText(/No\sdata\sfound/);
  };

  const expectEmptyStateToBeInTheDocument = () => {
    const emptyState = queryEmptyState();
    expect(emptyState).toBeInTheDocument();
  };

  it("renders table element with respective columns", () => {
    render(<DataTable columns={peopleColumns} data={peopleData} />);

    const table = screen.getByRole("table");
    expect(table).toBeInTheDocument();

    const nameHead = screen.getByRole("columnheader", { name: "Name" });
    expect(nameHead).toBeInTheDocument();

    const someCell = screen.getByRole("cell", { name: peopleData.at(0)?.name });
    expect(someCell).toBeInTheDocument();
  });

  describe("empty state", () => {
    it("shows default empty state", () => {
      render(<DataTable columns={peopleColumns} data={[]} />);

      expectEmptyStateToBeInTheDocument();
    });

    it("shows entityName", () => {
      render(
        <DataTable columns={peopleColumns} data={[]} entityName="users" />,
      );
      const emptyStateWithEntityName = screen.getByText(/No\susers\sfound/);
      expect(emptyStateWithEntityName).toBeInTheDocument();
    });

    it("shows customized messages", () => {
      render(
        <DataTable
          columns={peopleColumns}
          data={[]}
          empty={{ children: "Custom error message" }}
        />,
      );
      const customEmptyState = screen.getByText("Custom error message");
      expect(customEmptyState).toBeInTheDocument();
      const defaultEmptyState = queryEmptyState();
      expect(defaultEmptyState).not.toBeInTheDocument();
    });

    it("shows no error state if empty overrides default checks", () => {
      render(<DataTable columns={peopleColumns} data={[]} empty={false} />);
      const emptyState = queryEmptyState();
      expect(emptyState).not.toBeInTheDocument();
    });
  });

  it.each([
    { state: "error", props: { error: true } },
    { state: "loading", props: { loading: true } },
  ])("hides pagination in the $state state", ({ props }) => {
    render(
      <DataTable
        columns={peopleColumns}
        data={peopleData}
        pageSize={2}
        {...props}
      />,
    );

    const paginationCounter = screen.queryByText(`1-2 of ${peopleData.length}`);
    expect(paginationCounter).not.toBeInTheDocument();
  });

  it("keeps pagination for an error object that is not shown", () => {
    render(
      <DataTable
        columns={peopleColumns}
        data={peopleData}
        pageSize={2}
        error={{ show: false }}
      />,
    );

    const paginationCounter = screen.getByText(`1-2 of ${peopleData.length}`);
    expect(paginationCounter).toBeInTheDocument();
  });

  it("paginates data", () => {
    render(
      <DataTable columns={peopleColumns} data={peopleData} pageSize={2} />,
    );

    expect(getRows()).toHaveLength(2);
    const paginationCounter = screen.getByText(`1-2 of ${peopleData.length}`);
    expect(paginationCounter).toBeInTheDocument();

    const pageFour = screen.getByRole("button", { name: "4" });
    fireEvent.click(pageFour);

    expect(getRows()).toHaveLength(1);
    const lastCell = screen.getByRole("cell", {
      name: peopleData.at(-1)?.name,
    });
    expect(lastCell).toBeInTheDocument();

    const lastPagePaginationCounter = screen.getByText(
      `7-7 of ${peopleData.length}`,
    );
    expect(lastPagePaginationCounter).toBeInTheDocument();
  });

  it("sorts data", () => {
    render(
      <DataTable columns={peopleColumns} data={peopleData} pageSize={2} />,
    );

    const enableDescSortButton = screen.getByRole("button", {
      name: "Sort descending by Age column",
    });
    fireEvent.click(enableDescSortButton);
    expectNamesInGivenOrder([...peopleData].sort((a, b) => b.age - a.age));

    const enableAscSortButton = screen.getByRole("button", {
      name: "Sort ascending by Age column",
    });
    fireEvent.click(enableAscSortButton);
    expectNamesInGivenOrder([...peopleData].sort((a, b) => a.age - b.age));

    const disabledSortButton = screen.getByRole("button", {
      name: "Disable sorting by Age column",
    });
    fireEvent.click(disabledSortButton);
    // Just order of the data
    expectNamesInGivenOrder(peopleData);
  });

  it("exposes the sort direction on the sorted column header", async () => {
    const user = userEvent.setup();
    render(<DataTable columns={peopleColumns} data={peopleData} />);

    const nameHeader = screen.getByRole("columnheader", { name: /Name/ });
    const ageHeader = screen.getByRole("columnheader", { name: /Age/ });
    expect(nameHeader).not.toHaveAttribute("aria-sort");
    expect(ageHeader).not.toHaveAttribute("aria-sort");

    await user.click(
      screen.getByRole("button", { name: "Sort descending by Age column" }),
    );
    expect(ageHeader).toHaveAttribute("aria-sort", "descending");
    expect(nameHeader).not.toHaveAttribute("aria-sort");

    await user.click(
      screen.getByRole("button", { name: "Sort ascending by Age column" }),
    );
    expect(ageHeader).toHaveAttribute("aria-sort", "ascending");

    await user.click(
      screen.getByRole("button", { name: "Disable sorting by Age column" }),
    );
    expect(ageHeader).not.toHaveAttribute("aria-sort");
  });

  it("shows sort buttons only for sortable columns", () => {
    const columns = [
      columnHelper.accessor("name", {
        header: "Name",
        enableColumnFilter: false,
      }),
      columnHelper.accessor("age", {
        header: "Age",
        enableSorting: false,
      }),
    ];
    render(<DataTable columns={columns} data={peopleData} />);

    fireEvent.click(
      screen.getByRole("button", { name: "Sort ascending by Name column" }),
    );
    expectNamesInGivenOrder(
      [...peopleData].sort((a, b) => a.name.localeCompare(b.name)),
    );
    expect(
      within(screen.getByRole("columnheader", { name: "Age" })).queryByRole(
        "button",
      ),
    ).not.toBeInTheDocument();
  });

  it("supports controlled sorting", () => {
    const onSortingChange = vitest.fn();
    const ControlledTable = () => {
      const [sorting, setSorting] = useState<SortingState>([]);
      return (
        <DataTable
          columns={peopleColumns}
          data={peopleData}
          state={{ sorting }}
          onSortingChange={(updater) => {
            onSortingChange(updater);
            setSorting(updater);
          }}
        />
      );
    };
    render(<ControlledTable />);

    fireEvent.click(
      screen.getByRole("button", { name: "Sort descending by Age column" }),
    );

    expect(onSortingChange).toHaveBeenCalledTimes(1);
    expectNamesInGivenOrder([...peopleData].sort((a, b) => b.age - a.age));
  });

  it("merges pageSize with initial pagination state", () => {
    render(
      <DataTable
        columns={peopleColumns}
        data={peopleData}
        pageSize={2}
        initialState={{ pagination: { pageIndex: 1, pageSize: 2 } }}
      />,
    );

    expect(screen.getByText(`3-4 of ${peopleData.length}`)).toBeInTheDocument();
  });

  it("resets pagination when filtering from a later page", async () => {
    const user = userEvent.setup();
    render(
      <DataTable columns={peopleColumns} data={peopleData} pageSize={2} />,
    );
    await user.click(screen.getByRole("button", { name: "4" }));
    await user.type(
      screen.getByRole("textbox", { name: "Search..." }),
      "Lorem",
    );

    await screen.findByText("1-1 of 1");
    expect(screen.getByRole("cell", { name: "Lorem" })).toBeInTheDocument();
  });

  it("formats date columns of any date value type", () => {
    const createdAt = new Date(2026, 0, 2, 3, 4);
    const data = [{ name: "Ada", createdAt, updatedAt: null }];
    const eventHelper = createDataTableColumnHelper<(typeof data)[number]>();
    const columns = [
      eventHelper.accessor("createdAt", { header: "Date", cell: dateColumn }),
      eventHelper.accessor("createdAt", {
        id: "createdAtTime",
        header: "Date Time",
        cell: dateTimeColumn,
      }),
      eventHelper.accessor("updatedAt", {
        header: "Updated",
        cell: dateColumn,
      }),
    ];
    render(<DataTable columns={columns} data={data} />);

    expect(
      screen.getByRole("cell", { name: formatDate(createdAt) }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("cell", { name: formatDateTime(createdAt) }),
    ).toBeInTheDocument();
  });

  describe("custom filter functions", () => {
    const startsWith = constructFilterFn({
      filter: (dataValue: unknown, filterValue: unknown) =>
        String(dataValue)
          .toLowerCase()
          .startsWith(String(filterValue).toLowerCase()),
    });
    const initialState = { columnFilters: [{ id: "name", value: "a" }] };
    const startingWithA = peopleData.filter((person) =>
      person.name.toLowerCase().startsWith("a"),
    );

    it("accepts filter functions in column definitions", () => {
      const columns = [
        columnHelper.accessor("name", { header: "Name", filterFn: startsWith }),
      ];
      render(
        <DataTable
          columns={columns}
          data={peopleData}
          initialState={initialState}
        />,
      );

      expectNamesInGivenOrder(startingWithA);
    });

    it("accepts extended features", () => {
      const features = tableFeatures({
        ...dataTableFeatures,
        filterFns: {
          ...dataTableFeatures.filterFns,
          includesString: startsWith,
        },
      });
      const columns = [
        columnHelper.accessor("name", {
          header: "Name",
          filterFn: "includesString",
        }),
      ];
      render(
        <DataTable
          columns={columns}
          data={peopleData}
          features={features}
          initialState={initialState}
        />,
      );

      expectNamesInGivenOrder(startingWithA);
    });
  });

  describe("built-in filter functions", () => {
    it("resolves built-in filter functions by name", () => {
      const columns = [
        columnHelper.accessor("name", {
          header: "Name",
          filterFn: "startsWith",
        }),
      ];
      render(
        <DataTable
          columns={columns}
          data={peopleData}
          initialState={{ columnFilters: [{ id: "name", value: "j" }] }}
        />,
      );

      const startingWithJ = peopleData.filter((person) =>
        person.name.startsWith("J"),
      );
      expect(getRows()).toHaveLength(startingWithJ.length);
      expectNamesInGivenOrder(startingWithJ);
    });

    it("filters date columns with the auto filter function", () => {
      const columns = [
        columnHelper.accessor("name", { header: "Name" }),
        columnHelper.accessor("updatedAt", { header: "Updated" }),
      ];
      const from = new Date(2020, 0, 1);
      const to = new Date(2025, 0, 1);
      render(
        <DataTable
          columns={columns}
          data={peopleData}
          initialState={{
            columnFilters: [{ id: "updatedAt", value: [from, to] }],
          }}
        />,
      );

      const updatedInRange = peopleData.filter(
        ({ updatedAt }) =>
          updatedAt !== null && updatedAt >= from && updatedAt <= to,
      );
      expect(getRows()).toHaveLength(updatedInRange.length);
      expectNamesInGivenOrder(updatedInRange);
    });
  });

  it("filters data with fuzzy search", async () => {
    const user = userEvent.setup();
    render(<DataTable columns={peopleColumns} data={peopleData} />);

    const searchInput = screen.getByRole("textbox", { name: "Search..." });
    await user.type(searchInput, "4");

    // search is debounced, wait for it to happen
    await screen.findByText("1-3 of 3");
    expectNamesInGivenOrder(
      peopleData.filter((person) => person.age.toString().includes("4")),
    );

    await user.clear(searchInput);
    await user.type(searchInput, "lor");

    await screen.findByText("1-1 of 1");
    expectNamesInGivenOrder(
      peopleData.filter((person) => person.name.toLowerCase().includes("lor")),
    );

    await user.clear(searchInput);
    await user.type(searchInput, "1111");

    const emptyState = await screen.findByText(/No data found/);
    expect(emptyState).toBeInTheDocument();
    const searchTextDisplayed = screen.getByText(/"1111"/);
    expect(searchTextDisplayed).toBeInTheDocument();
  });

  it("shows correct filters empty state", () => {
    const initialState = {
      columnFilters: [{ id: peopleColumn.age.id ?? "", value: 9999 }],
    };
    const { rerender } = render(
      <DataTable
        columns={peopleColumns}
        data={peopleData}
        initialState={initialState}
      />,
    );

    const emptyState = screen.getByText(
      /No\sdata\sfound\sfor\syour\sselected\sfilters/,
    );
    expect(emptyState).toBeInTheDocument();

    rerender(
      <DataTable
        columns={peopleColumns}
        data={[]}
        initialState={initialState}
      />,
    );

    // When there is no data at all, it shows regular message
    const emptyStateForFilters = screen.queryByText(
      /No\sdata\sfound\sfor\syour\sselected\sfilters/,
    );
    expect(emptyStateForFilters).not.toBeInTheDocument();
  });

  it("supports entityName for search", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        columns={peopleColumns}
        data={peopleData}
        entityName="users"
      />,
    );

    const searchInput = screen.getByRole("textbox", {
      name: "Search users...",
    });
    await user.type(searchInput, "44444lorem44444");

    const emptyState = await screen.findByText(/No users found/);
    expect(emptyState).toBeInTheDocument();
  });

  describe("minimal", () => {
    it("hides header", () => {
      render(<DataTable columns={peopleColumns} data={peopleData} minimal />);

      const searchInput = screen.queryByRole("textbox", { name: "Search..." });
      expect(searchInput).not.toBeInTheDocument();
    });

    it("hides pagination counter if no pagination to show", () => {
      render(<DataTable columns={peopleColumns} data={peopleData} minimal />);

      const paginationCounter = screen.queryByRole("1-7 of 7");
      expect(paginationCounter).not.toBeInTheDocument();
    });

    it("shows pagination counter if paginated", () => {
      render(
        <DataTable
          columns={peopleColumns}
          data={peopleData}
          minimal
          pageSize={2}
        />,
      );

      const paginationCounter = screen.getByText("1-2 of 7");
      expect(paginationCounter).toBeInTheDocument();
    });
  });

  describe("row click", () => {
    it("calls onRowClick when clicking table cell", () => {
      const onRowClick = vitest.fn();
      render(
        <DataTable
          columns={peopleColumns}
          data={peopleData}
          tableView={{ onRowClick }}
        />,
      );

      const firstCell = screen.getByRole("cell", {
        name: peopleData[0]?.name,
      });
      fireEvent.click(firstCell);

      expect(onRowClick).toHaveBeenCalledWith(peopleData[0], expect.anything());
    });

    it("supports custom isRowClicked", () => {
      const onRowClick = vitest.fn();
      const isRowClicked = vitest.fn(() => true);
      render(
        <DataTable
          columns={peopleColumns}
          data={peopleData}
          tableView={{ onRowClick, isRowClicked }}
        />,
      );

      const firstCell = screen.getByRole("cell", {
        name: peopleData[0]?.name,
      });
      fireEvent.click(firstCell);

      expect(isRowClicked).toHaveBeenCalled();
      expect(onRowClick).toHaveBeenCalledWith(peopleData[0], expect.anything());
    });
  });

  describe("row keyboard activation", () => {
    const actionColumns = [
      peopleColumn.name,
      columnHelper.display({
        id: "actions",
        cell: (props) => (
          <button type="button">Open {props.row.original.name}</button>
        ),
      }),
    ];

    it("calls onRowClick once when Enter is pressed on a focused row", async () => {
      const user = userEvent.setup();
      const onRowClick = vitest.fn();
      render(
        <DataTable
          columns={peopleColumns}
          data={peopleData}
          tableView={{ onRowClick }}
        />,
      );

      const [firstRow] = getRows();
      firstRow?.focus();
      await user.keyboard("{Enter}");

      expect(onRowClick).toHaveBeenCalledTimes(1);
      expect(onRowClick).toHaveBeenCalledWith(peopleData[0], expect.anything());
    });

    it("does not call onRowClick for keys pressed on a button in a cell", async () => {
      const user = userEvent.setup();
      const onRowClick = vitest.fn();
      const onActionClick = vitest.fn();
      render(
        <div onClickCapture={onActionClick}>
          <DataTable
            columns={actionColumns}
            data={peopleData}
            tableView={{ onRowClick }}
          />
        </div>,
      );

      const button = screen.getByRole("button", { name: "Open John" });
      button.focus();
      await user.keyboard("{Enter}");
      await user.keyboard(" ");

      expect(onActionClick).toHaveBeenCalledTimes(2);
      expect(onRowClick).not.toHaveBeenCalled();
    });

    it("leaves rows without onRowClick out of the tab order", () => {
      render(<DataTable columns={peopleColumns} data={peopleData} />);

      getRows().forEach((row) => {
        expect(row).not.toHaveAttribute("tabindex");
      });
    });
  });

  describe("cellClassName", () => {
    it("applies static cellClassName to cells", () => {
      const columns = [
        columnHelper.accessor("name", {
          header: "Name",
          id: "name",
          meta: { cellClassName: "bg-success-subtle text-success-text" },
        }),
        peopleColumn.age,
      ];
      render(<DataTable columns={columns} data={peopleData} />);

      const nameCell = screen.getByRole("cell", {
        name: peopleData.at(0)?.name,
      });
      expect(nameCell).toHaveClass("bg-success-subtle", "text-success-text");

      const ageCell = screen.getByRole("cell", {
        name: String(peopleData.at(0)?.age),
      });
      expect(ageCell).not.toHaveClass("bg-success-subtle");
    });

    it("applies dynamic cellClassName based on cell value", () => {
      const columns = [
        peopleColumn.name,
        columnHelper.accessor("age", {
          header: "Age",
          id: "age",
          meta: {
            cellClassName: (ctx) => {
              const age = ctx.getValue();
              if (age < 18) return "bg-warning-subtle text-warning-text";
              return "bg-success-subtle text-success-text";
            },
          },
        }),
      ];
      render(<DataTable columns={columns} data={peopleData} />);

      // Ralph is 12, should get warning
      const youngCell = screen.getByRole("cell", { name: "12" });
      expect(youngCell).toHaveClass("bg-warning-subtle", "text-warning-text");

      // John is 52, should get success
      const olderCell = screen.getByRole("cell", { name: "52" });
      expect(olderCell).toHaveClass("bg-success-subtle", "text-success-text");
    });

    it("does not add extra classes when meta is undefined", () => {
      render(<DataTable columns={peopleColumns} data={peopleData} />);

      const cell = screen.getByRole("cell", {
        name: peopleData.at(0)?.name,
      });
      expect(cell).toHaveClass("p-4");
      expect(cell.className).not.toContain("bg-");
    });
  });

  describe("column sizing", () => {
    const getHeader = (name: string) =>
      screen.getByRole("columnheader", { name });

    it("applies no width to columns without sizes", () => {
      render(<DataTable columns={peopleColumns} data={peopleData} />);

      // TanStack Table's default size of 150 is not a size the column asked for.
      expect(getHeader("Name")).not.toHaveAttribute("style");
      expect(
        screen.getByRole("cell", { name: peopleData[0]?.name }),
      ).not.toHaveAttribute("style");
    });

    it("applies the sizes of column definitions to header and body cells", () => {
      const columns = [
        columnHelper.accessor("name", {
          header: "Name",
          size: 240,
          minSize: 120,
          maxSize: 320,
        }),
        columnHelper.accessor("age", { header: "Age", minSize: 80 }),
        columnHelper.accessor("updatedAt", {
          header: "Updated",
          cell: dateColumn,
        }),
      ];
      render(<DataTable columns={columns} data={peopleData} />);

      const nameStyle = {
        width: "240px",
        minWidth: "120px",
        maxWidth: "320px",
      };
      expect(getHeader("Name")).toHaveStyle(nameStyle);
      expect(
        screen.getByRole("cell", { name: peopleData[0]?.name }),
      ).toHaveStyle(nameStyle);

      const ageHeader = getHeader("Age");
      expect(ageHeader).toHaveStyle({ minWidth: "80px" });
      expect(ageHeader.style.width).toBe("");
      expect(ageHeader.style.maxWidth).toBe("");

      expect(getHeader("Updated")).not.toHaveAttribute("style");
    });

    it("applies the sizes of defaultColumn to every column", () => {
      render(
        <DataTable
          columns={[
            peopleColumn.name,
            columnHelper.accessor("age", { header: "Age", minSize: 60 }),
          ]}
          data={peopleData}
          defaultColumn={{ minSize: 100, maxSize: 300 }}
        />,
      );

      expect(getHeader("Name")).toHaveStyle({
        minWidth: "100px",
        maxWidth: "300px",
      });
      // The column definition wins over the default.
      expect(getHeader("Age")).toHaveStyle({
        minWidth: "60px",
        maxWidth: "300px",
      });
    });

    it("keeps the TanStack size API for custom views", () => {
      render(
        <DataTable
          columns={[
            peopleColumn.name,
            columnHelper.accessor("age", { header: "Age", size: 90 }),
          ]}
          data={peopleData}
        >
          {({ table }) => (
            <output>
              {table
                .getAllLeafColumns()
                .map((column) => column.getSize())
                .join(",")}
            </output>
          )}
        </DataTable>,
      );

      expect(screen.getByRole("status")).toHaveTextContent("150,90");
    });
  });

  describe("cellOverflow", () => {
    const longName = "Bartholomew Alexander Montgomery-Fitzgerald";
    const longData = [
      { name: longName, age: 52, updatedAt: null },
      { name: "Doe", age: 19, updatedAt: null },
    ];

    /**
     * jsdom does no layout, so the content width that exceeds the cell is mocked.
     */
    const mockOverflow = (isOverflowing: (element: HTMLElement) => boolean) => {
      const clientWidth = vi
        .spyOn(HTMLElement.prototype, "clientWidth", "get")
        .mockReturnValue(100);
      const scrollWidth = vi
        .spyOn(HTMLElement.prototype, "scrollWidth", "get")
        .mockImplementation(function scrollWidthMock(this: HTMLElement) {
          return isOverflowing(this) ? 300 : 100;
        });
      return () => {
        clientWidth.mockRestore();
        scrollWidth.mockRestore();
      };
    };

    const overflowsLongName = (element: HTMLElement) =>
      element.textContent === longName;

    const truncatedNameColumns = [
      columnHelper.accessor("name", {
        header: "Name",
        maxSize: 200,
        meta: { cellOverflow: "truncate" },
      }),
      peopleColumn.age,
    ];

    it("lets a column override the cellOverflow of the table", () => {
      render(
        <DataTable
          columns={[
            columnHelper.accessor("name", {
              header: "Name",
              size: 200,
              meta: { cellOverflow: "wrap" },
            }),
            peopleColumn.age,
          ]}
          data={peopleData}
          tableView={{ cellOverflow: "truncate" }}
        />,
      );

      const nameCell = screen.getByRole("cell", { name: peopleData[0]?.name });
      expect(nameCell).toHaveClass("wrap-anywhere");
      expect(nameCell).not.toHaveClass("truncate");
      expect(nameCell).toHaveStyle({ width: "200px" });
      expect(
        screen.getByRole("cell", { name: String(peopleData[0]?.age) }),
      ).toHaveClass("truncate");
    });

    it("sizes a truncating column by its header, not by its content", () => {
      render(<DataTable columns={truncatedNameColumns} data={longData} />);

      // Without a size, the column prefers its widest allowed width.
      expect(screen.getByRole("columnheader", { name: "Name" })).toHaveStyle({
        width: "200px",
        maxWidth: "200px",
      });
      const cell = screen.getByRole("cell", { name: longName });
      expect(cell).not.toHaveAttribute("style");
    });

    it("reveals the whole text of a cut off cell on hover", async () => {
      const user = userEvent.setup();
      const restore = mockOverflow(overflowsLongName);
      render(<DataTable columns={truncatedNameColumns} data={longData} />);

      const cell = screen.getByRole("cell", { name: longName });
      expect(cell).toHaveAttribute("data-truncated", "true");
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

      await user.hover(cell);

      expect(await screen.findByRole("tooltip")).toHaveTextContent(longName);
      // The tooltip is not rendered inside the table, where a row cannot contain it.
      expect(
        within(screen.getByRole("table")).queryByRole("tooltip"),
      ).not.toBeInTheDocument();
      restore();
    });

    it("reveals the whole text of a cut off cell on keyboard focus", async () => {
      const user = userEvent.setup();
      const restore = mockOverflow(overflowsLongName);
      render(
        <DataTable columns={truncatedNameColumns} data={longData} minimal />,
      );

      const cell = screen.getByRole("cell", { name: longName });
      expect(cell).toHaveAttribute("tabindex", "0");

      // The sort buttons of the two headers come first.
      await user.tab();
      await user.tab();
      await user.tab();
      expect(cell).toHaveFocus();
      expect(await screen.findByRole("tooltip")).toHaveTextContent(longName);

      await user.keyboard("{Escape}");
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
      restore();
    });

    it("keeps cells that fit out of the tab order and without a tooltip", async () => {
      const user = userEvent.setup();
      const restore = mockOverflow(overflowsLongName);
      render(<DataTable columns={truncatedNameColumns} data={longData} />);

      const cell = screen.getByRole("cell", { name: "Doe" });
      expect(cell).toHaveClass("truncate");
      expect(cell).not.toHaveAttribute("tabindex");
      expect(cell).not.toHaveAttribute("data-truncated");

      await user.hover(cell);

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
      restore();
    });

    it("measures again when the content changes", () => {
      const restore = mockOverflow(overflowsLongName);
      const { rerender } = render(
        <DataTable columns={truncatedNameColumns} data={longData} />,
      );
      expect(screen.getByRole("cell", { name: longName })).toHaveAttribute(
        "tabindex",
        "0",
      );

      rerender(
        <DataTable
          columns={truncatedNameColumns}
          data={[{ name: "Ann", age: 52, updatedAt: null }]}
        />,
      );

      expect(screen.getByRole("cell", { name: "Ann" })).not.toHaveAttribute(
        "tabindex",
      );
      restore();
    });

    it("keeps custom cell renderers and cell classes", () => {
      const restore = mockOverflow(overflowsLongName);
      render(
        <DataTable
          columns={[
            columnHelper.accessor("name", {
              header: "Name",
              cell: (props) => <a href="/people">{props.getValue()}</a>,
              meta: { cellOverflow: "truncate", cellClassName: "font-medium" },
            }),
          ]}
          data={longData}
        />,
      );

      const link = screen.getByRole("link", { name: longName });
      const cell = screen.getByRole("cell", { name: longName });
      expect(cell).toContainElement(link);
      expect(cell).toHaveClass("truncate", "font-medium");
      restore();
    });

    it("keeps row clicks on cut off cells", () => {
      const restore = mockOverflow(overflowsLongName);
      const onRowClick = vitest.fn();
      render(
        <DataTable
          columns={truncatedNameColumns}
          data={longData}
          tableView={{ onRowClick }}
        />,
      );

      fireEvent.click(screen.getByRole("cell", { name: longName }));

      expect(onRowClick).toHaveBeenCalledWith(longData[0], expect.anything());
      restore();
    });
  });

  describe("custom view", () => {
    it("renders people using custom view", () => {
      render(
        <DataTable columns={peopleColumns} data={peopleData}>
          {({ rows }) => (
            <>
              {rows.map((row) => {
                const person = row.original;
                return (
                  <div key={row.id} role="row">
                    Person name - {person.name}
                  </div>
                );
              })}
            </>
          )}
        </DataTable>,
      );

      const roles = screen.getAllByRole("row");
      expect(roles).toHaveLength(peopleData.length);

      const john = screen.getByText("Person name - John");
      expect(john).toBeInTheDocument();
    });

    it("shows empty state", () => {
      render(
        <DataTable columns={peopleColumns} data={[]}>
          {() => null}
        </DataTable>,
      );

      expectEmptyStateToBeInTheDocument();
    });
  });
});
