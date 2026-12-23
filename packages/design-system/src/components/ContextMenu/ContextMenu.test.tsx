//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { vitest } from "vitest";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from ".";

const Menu = ({ onDelete }: { onDelete: () => void }) => (
  <ContextMenu>
    <ContextMenuTrigger>Area</ContextMenuTrigger>
    <ContextMenuContent aria-label="Actions">
      <ContextMenuLabel>Edit</ContextMenuLabel>
      <ContextMenuItem>
        Duplicate
        <ContextMenuShortcut>⌘D</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuSub>
        <ContextMenuSubTrigger>Add</ContextMenuSubTrigger>
        <ContextMenuSubContent>
          <ContextMenuItem>Text</ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
      <ContextMenuSeparator />
      <ContextMenuItem variant="destructive" onSelect={onDelete}>
        Delete
      </ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
);

describe("ContextMenu", () => {
  it("opens on a context menu event and runs the chosen item", () => {
    const onDelete = vitest.fn();
    render(<Menu onDelete={onDelete} />);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    fireEvent.contextMenu(screen.getByText("Area"));

    expect(screen.getByRole("menu", { name: "Actions" })).toBeInTheDocument();
    expect(screen.getByText("Edit")).toBeInTheDocument();
    expect(screen.getByText("⌘D")).toBeInTheDocument();
    expect(screen.getByRole("separator")).toBeInTheDocument();
    const remove = screen.getByRole("menuitem", { name: "Delete" });
    expect(remove).toHaveAttribute("data-variant", "destructive");

    fireEvent.click(remove);

    expect(onDelete).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("keeps a right-click inside the menu from reaching the trigger", () => {
    const onTrigger = vitest.fn();
    render(
      <ContextMenu>
        <ContextMenuTrigger onContextMenu={onTrigger}>Area</ContextMenuTrigger>
        <ContextMenuContent aria-label="Actions">
          <ContextMenuItem>Duplicate</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Area"));
    expect(onTrigger).toHaveBeenCalledOnce();

    const opened = fireEvent.contextMenu(
      screen.getByRole("menuitem", { name: "Duplicate" }),
    );

    expect(opened).toBe(false);
    expect(onTrigger).toHaveBeenCalledOnce();
    expect(screen.getByRole("menu", { name: "Actions" })).toBeInTheDocument();
  });

  it("opens a submenu from the keyboard", () => {
    render(<Menu onDelete={vitest.fn()} />);
    fireEvent.contextMenu(screen.getByText("Area"));

    const add = screen.getByRole("menuitem", { name: "Add" });
    expect(add).toHaveAttribute("aria-haspopup", "menu");
    add.focus();
    fireEvent.keyDown(add, { key: "ArrowRight" });

    expect(screen.getByRole("menuitem", { name: "Text" })).toBeInTheDocument();
  });
});
