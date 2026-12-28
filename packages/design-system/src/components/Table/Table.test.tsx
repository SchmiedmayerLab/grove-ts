//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { MouseEvent } from "react";
import { createPortal } from "react-dom";
import { vitest } from "vitest";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableRowProps,
} from ".";

describe("TableCaption", () => {
  it("names the table", () => {
    render(
      <Table>
        <TableCaption>Upcoming visits</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Participant</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Participant 1</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );

    expect(
      screen.getByRole("table", { name: "Upcoming visits" }),
    ).toBeInTheDocument();
  });
});

const renderRow = (props: TableRowProps) =>
  render(
    <Table>
      <TableBody>
        <TableRow {...props}>
          <TableCell>Participant 042</TableCell>
          <TableCell>
            <input aria-label="Note" />
            <button type="button">Message</button>
            {createPortal(<div>Menu item</div>, document.body)}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );

describe("TableRow", () => {
  it("stays out of the tab order without onClick", () => {
    renderRow({});

    expect(screen.getByRole("row")).not.toHaveAttribute("tabindex");
  });

  it.each([
    ["Enter", "{Enter}"],
    ["Space", " "],
  ])(
    "calls onClick once when %s is pressed on the focused row",
    async (_, key) => {
      const user = userEvent.setup();
      const onClick = vitest.fn((event: MouseEvent) => event.target);
      renderRow({ onClick });

      await user.tab();
      await user.keyboard(key);

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onClick).toHaveReturnedWith(screen.getByRole("row"));
    },
  );

  it("prevents the page from scrolling on Space", () => {
    renderRow({ onClick: vitest.fn() });

    const row = screen.getByRole("row");
    const isNotPrevented = fireEvent.keyDown(row, { key: " " });

    expect(isNotPrevented).toBe(false);
  });

  it("activates the row only once while a key is held", () => {
    const onClick = vitest.fn();
    renderRow({ onClick });

    const row = screen.getByRole("row");
    fireEvent.keyDown(row, { key: "Enter" });
    fireEvent.keyDown(row, { key: "Enter", repeat: true });
    fireEvent.keyDown(row, { key: "Enter", repeat: true });

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("passes the modifier keys of the key press to onClick", async () => {
    const user = userEvent.setup();
    const onClick = vitest.fn((event: MouseEvent) => ({
      ctrlKey: event.ctrlKey,
      metaKey: event.metaKey,
    }));
    renderRow({ onClick });

    await user.tab();
    await user.keyboard("{Control>}{Enter}{/Control}");

    expect(onClick).toHaveReturnedWith({ ctrlKey: true, metaKey: false });
  });

  it("ignores other keys and keys pressed inside the row", async () => {
    const user = userEvent.setup();
    const onClick = vitest.fn();
    renderRow({ onClick });

    await user.tab();
    await user.keyboard("a{ArrowDown}");
    await user.tab();
    expect(screen.getByRole("textbox", { name: "Note" })).toHaveFocus();
    await user.keyboard(" {Enter}");

    expect(onClick).not.toHaveBeenCalled();
  });

  it("calls onClick for a click on a cell", async () => {
    const user = userEvent.setup();
    const onClick = vitest.fn();
    renderRow({ onClick });

    await user.click(screen.getByRole("cell", { name: "Participant 042" }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("leaves clicks and keys on a button in a cell to the button", async () => {
    const user = userEvent.setup();
    const onClick = vitest.fn();
    renderRow({ onClick });

    await user.click(screen.getByRole("button", { name: "Message" }));
    await user.keyboard("{Enter}");
    await user.keyboard(" ");

    expect(onClick).not.toHaveBeenCalled();
  });

  it("ignores clicks in a portal opened from a cell", async () => {
    const user = userEvent.setup();
    const onClick = vitest.fn();
    renderRow({ onClick });

    await user.click(screen.getByText("Menu item"));

    expect(onClick).not.toHaveBeenCalled();
  });

  it("calls onKeyDown and lets it prevent the activation", async () => {
    const user = userEvent.setup();
    const onClick = vitest.fn();
    const onKeyDown = vitest.fn(
      (event: { key: string; preventDefault: () => void }) => {
        if (event.key === "Enter") event.preventDefault();
      },
    );
    renderRow({ onClick, onKeyDown });

    await user.tab();
    await user.keyboard("{Enter}");
    expect(onKeyDown).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();

    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("calls onKeyDown without onClick", () => {
    const onKeyDown = vitest.fn();
    renderRow({ onKeyDown });

    fireEvent.keyDown(screen.getByRole("row"), { key: "Enter" });

    expect(onKeyDown).toHaveBeenCalledTimes(1);
  });
});
