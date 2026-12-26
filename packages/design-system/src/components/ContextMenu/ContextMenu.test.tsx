//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { useState } from "react";
import { vitest } from "vitest";
import { GroveProvider } from "@/GroveProvider";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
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

  it("shows no browser menu over an open menu", () => {
    render(<Menu onDelete={vitest.fn()} />);
    fireEvent.contextMenu(screen.getByText("Area"));

    const allowed = fireEvent.contextMenu(
      screen.getByRole("menuitem", { name: "Delete" }),
    );

    expect(allowed).toBe(false);
    expect(screen.getByRole("menu", { name: "Actions" })).toBeInTheDocument();
  });

  describe("inside the trigger of another menu", () => {
    const Nested = () => (
      <ContextMenu>
        <ContextMenuTrigger>
          <ContextMenu>
            <ContextMenuTrigger>Row</ContextMenuTrigger>
            <ContextMenuContent aria-label="Row actions">
              <ContextMenuItem>Duplicate</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </ContextMenuTrigger>
        <ContextMenuContent aria-label="Group actions">
          <ContextMenuItem>Collapse</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    );
    const openRowMenu = () => {
      fireEvent.contextMenu(screen.getByText("Row"));
      return screen.getByRole("menuitem", { name: "Duplicate" });
    };
    const openMenus = () =>
      screen
        .getAllByRole("menu", { hidden: true })
        .map((menu) => menu.ariaLabel);

    afterEach(() => {
      vitest.useRealTimers();
    });

    it("keeps a right-click on the inner menu from opening the outer one", () => {
      render(<Nested />);

      fireEvent.contextMenu(openRowMenu());

      expect(openMenus()).toEqual(["Row actions"]);
    });

    it.each(["touch", "pen"])(
      "keeps a long press with %s on the inner menu from opening the outer one",
      (pointerType) => {
        vitest.useFakeTimers();
        render(<Nested />);
        const item = openRowMenu();

        fireEvent.pointerDown(item, { pointerType });
        act(() => {
          vitest.advanceTimersByTime(1000);
        });

        expect(openMenus()).toEqual(["Row actions"]);
      },
    );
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

  it("skips disabled items and does not run them", () => {
    const onSelect = vitest.fn();
    render(
      <ContextMenu>
        <ContextMenuTrigger>Area</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem disabled onSelect={onSelect}>
            Move up
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Area"));
    const item = screen.getByRole("menuitem", { name: "Move up" });
    expect(item).toHaveAttribute("aria-disabled", "true");

    fireEvent.click(item);

    expect(onSelect).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("closes on Escape and gives the focus back to the trigger", async () => {
    render(
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <button type="button">Row</button>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Duplicate</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    const row = screen.getByRole("button", { name: "Row" });
    row.focus();
    fireEvent.contextMenu(row);
    const menu = screen.getByRole("menu");
    expect(menu).toContainElement(document.activeElement as HTMLElement);

    fireEvent.keyDown(menu, { key: "Escape" });

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    // Radix restores the focus after the menu has unmounted.
    await waitFor(() => expect(row).toHaveFocus());
  });

  it("toggles checkbox items and picks one radio item", () => {
    const Example = () => {
      const [wrap, setWrap] = useState(false);
      const [size, setSize] = useState("small");
      return (
        <ContextMenu>
          <ContextMenuTrigger>Area</ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuCheckboxItem checked={wrap} onCheckedChange={setWrap}>
              Wrap
            </ContextMenuCheckboxItem>
            <ContextMenuRadioGroup value={size} onValueChange={setSize}>
              <ContextMenuRadioItem value="small">Small</ContextMenuRadioItem>
              <ContextMenuRadioItem value="large">Large</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuContent>
        </ContextMenu>
      );
    };
    render(<Example />);
    fireEvent.contextMenu(screen.getByText("Area"));
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: "Wrap" }));
    fireEvent.contextMenu(screen.getByText("Area"));
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Wrap" }),
    ).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("menuitemradio", { name: "Large" }));
    fireEvent.contextMenu(screen.getByText("Area"));
    expect(
      screen.getByRole("menuitemradio", { name: "Large" }),
    ).toHaveAttribute("aria-checked", "true");
    expect(
      screen.getByRole("menuitemradio", { name: "Small" }),
    ).toHaveAttribute("aria-checked", "false");
  });

  it("lines up inset entries with checkbox and radio items", () => {
    render(
      <ContextMenu>
        <ContextMenuTrigger>Area</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel inset>Edit</ContextMenuLabel>
          <ContextMenuItem inset>Duplicate</ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger inset>Add</ContextMenuSubTrigger>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Area"));
    for (const text of ["Edit", "Duplicate", "Add"])
      expect(screen.getByText(text)).toHaveClass("pl-8");
  });

  it("leaves a mouse press on the menu to the browser", () => {
    const onPointerDown = vitest.fn();
    render(
      <ContextMenu>
        <ContextMenuTrigger>Area</ContextMenuTrigger>
        <ContextMenuContent onPointerDown={onPointerDown}>
          <ContextMenuItem>Duplicate</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Area"));

    const allowed = fireEvent.pointerDown(screen.getByRole("menuitem"), {
      pointerType: "mouse",
    });

    expect(allowed).toBe(true);
    expect(onPointerDown).toHaveBeenCalledOnce();
  });

  it("renders in place without a portal when the container is null", () => {
    const { container } = render(
      <ContextMenu>
        <ContextMenuTrigger>Area</ContextMenuTrigger>
        <ContextMenuContent container={null}>
          <ContextMenuItem>Duplicate</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Area"));
    expect(container).toContainElement(screen.getByRole("menu"));
  });

  it.each([
    ["portals the menu and its submenu into a given container", undefined],
    ["lets a submenu name a container of its own", null],
  ])("%s", (_, submenuContainer) => {
    const host = document.createElement("div");
    document.body.append(host);
    render(
      <ContextMenu>
        <ContextMenuTrigger>Area</ContextMenuTrigger>
        <ContextMenuContent container={host} aria-label="Actions">
          <ContextMenuSub>
            <ContextMenuSubTrigger>Add</ContextMenuSubTrigger>
            <ContextMenuSubContent
              container={submenuContainer}
              aria-label="Add"
            >
              <ContextMenuItem>Text</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </ContextMenuContent>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Area"));
    const add = screen.getByRole("menuitem", { name: "Add" });
    add.focus();
    fireEvent.keyDown(add, { key: "ArrowRight" });

    const menu = screen.getByRole("menu", { name: "Actions" });
    const submenu = screen.getByRole("menu", { name: "Add" });
    expect(host).toContainElement(menu);
    expect(host).toContainElement(submenu);
    // `null` renders the submenu in place, inside its menu.
    expect(menu.contains(submenu)).toBe(submenuContainer === null);
    host.remove();
  });

  it("portals the menu and its submenu into the root of the GroveProvider", () => {
    const root = document.createElement("div");
    document.body.append(root);
    render(
      <GroveProvider router={{ Link: () => null }} root={root}>
        <Menu onDelete={vitest.fn()} />
      </GroveProvider>,
    );
    fireEvent.contextMenu(screen.getByText("Area"));
    const add = screen.getByRole("menuitem", { name: "Add" });
    add.focus();
    fireEvent.keyDown(add, { key: "ArrowRight" });

    expect(root).toContainElement(
      screen.getByRole("menu", { name: "Actions" }),
    );
    expect(root).toContainElement(
      screen.getByRole("menuitem", { name: "Text" }),
    );
    root.remove();
  });
});
