//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { FileText } from "lucide-react";
import type { ReactNode } from "react";
import { type GroveContextRouter, GroveProvider } from "@/GroveProvider";
import { renderWithProviders } from "@/tests/helpers";
import {
  DropdownMenuDeleteItem,
  DropdownMenuEditItem,
  DropdownMenuOpenItem,
  DropdownMenuRenameItem,
} from ".";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../DropdownMenu";

const router: GroveContextRouter = {
  Link: (props) => <a {...props} />,
};

interface MenuProps {
  children: ReactNode;
}

const Menu = ({ children }: MenuProps) => (
  <DropdownMenu open={true}>
    <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
    <DropdownMenuContent>{children}</DropdownMenuContent>
  </DropdownMenu>
);

describe("DropdownMenuActionItems", () => {
  it("renders the default labels and icons", () => {
    renderWithProviders(
      <Menu>
        <DropdownMenuOpenItem />
        <DropdownMenuEditItem />
        <DropdownMenuRenameItem />
        <DropdownMenuDeleteItem />
      </Menu>,
    );

    for (const name of ["Open", "Edit", "Rename", "Delete"]) {
      const item = screen.getByRole("menuitem", { name });
      expect(item).toHaveAttribute("data-slot", "dropdown-menu-item");
      // The icon is decorative, the label alone names the item.
      expect(item.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    }
  });

  it("reads the default labels from the messages of GroveProvider", () => {
    render(
      <GroveProvider
        router={router}
        messages={{
          dropdownMenu: { open: "Abrir", edit: "Editar", delete: "Eliminar" },
        }}
      >
        <Menu>
          <DropdownMenuOpenItem />
          <DropdownMenuEditItem />
          <DropdownMenuRenameItem />
          <DropdownMenuDeleteItem />
        </Menu>
      </GroveProvider>,
    );

    expect(screen.getByRole("menuitem", { name: "Abrir" })).toBeVisible();
    expect(screen.getByRole("menuitem", { name: "Editar" })).toBeVisible();
    expect(screen.getByRole("menuitem", { name: "Rename" })).toBeVisible();
    expect(screen.getByRole("menuitem", { name: "Eliminar" })).toBeVisible();
  });

  it("replaces the label and the icon", () => {
    render(
      <Menu>
        <DropdownMenuOpenItem icon={<FileText data-testid="custom-icon" />}>
          Open report
        </DropdownMenuOpenItem>
        <DropdownMenuRenameItem icon={null}>
          Rename study
        </DropdownMenuRenameItem>
      </Menu>,
    );

    const openItem = screen.getByRole("menuitem", { name: "Open report" });
    expect(openItem.querySelectorAll("svg")).toHaveLength(1);
    expect(openItem).toContainElement(screen.getByTestId("custom-icon"));

    const renameItem = screen.getByRole("menuitem", { name: "Rename study" });
    expect(renameItem.querySelector("svg")).not.toBeInTheDocument();
  });

  it("forwards the item props", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const onDisabledSelect = vi.fn();
    renderWithProviders(
      <Menu>
        <DropdownMenuOpenItem inset onSelect={onSelect} className="font-bold" />
        <DropdownMenuRenameItem disabled onSelect={onDisabledSelect} />
      </Menu>,
    );

    const openItem = screen.getByRole("menuitem", { name: "Open" });
    expect(openItem).toHaveClass("pl-8", "font-bold");
    await user.click(openItem);
    expect(onSelect).toHaveBeenCalledOnce();

    const renameItem = screen.getByRole("menuitem", { name: "Rename" });
    expect(renameItem).toHaveAttribute("aria-disabled", "true");
    await user.click(renameItem);
    expect(onDisabledSelect).not.toHaveBeenCalled();
  });

  it("selects an item with the keyboard", async () => {
    const user = userEvent.setup();
    const onRename = vi.fn();
    renderWithProviders(
      <DropdownMenu>
        <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuOpenItem />
          <DropdownMenuRenameItem onSelect={onRename} />
          <DropdownMenuDeleteItem />
        </DropdownMenuContent>
      </DropdownMenu>,
    );

    screen.getByRole("button", { name: "Trigger" }).focus();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("menuitem", { name: "Open" })).toHaveFocus();

    // Typeahead uses the label, not the icon.
    await user.keyboard("r");
    expect(screen.getByRole("menuitem", { name: "Rename" })).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(onRename).toHaveBeenCalledOnce();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("renders only the delete item with the danger intent", () => {
    renderWithProviders(
      <Menu>
        <DropdownMenuOpenItem />
        <DropdownMenuEditItem />
        <DropdownMenuRenameItem />
        <DropdownMenuDeleteItem />
      </Menu>,
    );

    for (const name of ["Open", "Edit", "Rename"]) {
      expect(screen.getByRole("menuitem", { name })).toHaveAttribute(
        "data-intent",
        "neutral",
      );
    }
    const deleteItem = screen.getByRole("menuitem", { name: "Delete" });
    expect(deleteItem).toHaveAttribute("data-intent", "danger");
  });

  it("renders the default icon and label inside the child with asChild", () => {
    renderWithProviders(
      <Menu>
        <DropdownMenuEditItem asChild>
          <a href="/studies/1" />
        </DropdownMenuEditItem>
        <DropdownMenuDeleteItem asChild>
          <a href="/studies/1/delete">Delete study</a>
        </DropdownMenuDeleteItem>
      </Menu>,
    );

    const editLink = screen.getByRole("menuitem", { name: "Edit" });
    expect(editLink.tagName).toBe("A");
    expect(editLink).toHaveAttribute("href", "/studies/1");
    expect(editLink.querySelectorAll("svg")).toHaveLength(1);

    const deleteLink = screen.getByRole("menuitem", { name: "Delete study" });
    expect(deleteLink.tagName).toBe("A");
    expect(deleteLink.querySelectorAll("svg")).toHaveLength(1);
  });
});
