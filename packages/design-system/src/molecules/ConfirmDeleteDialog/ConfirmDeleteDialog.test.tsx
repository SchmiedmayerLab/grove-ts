//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vitest } from "vitest";
import { ConfirmDeleteDialog } from ".";

describe("ConfirmDeleteDialog", () => {
  it("renders dialog with confirm delete button", () => {
    const onDelete = vitest.fn();
    render(
      <ConfirmDeleteDialog
        open={true}
        onOpenChange={vitest.fn()}
        onDelete={onDelete}
        entityName="user"
      />,
    );

    const deleteButton = screen.getByRole("button", { name: "Delete user" });
    expect(deleteButton).toBeInTheDocument();

    fireEvent.click(deleteButton);
    expect(onDelete).toHaveBeenCalled();
  });

  it("renders single item name", () => {
    render(
      <ConfirmDeleteDialog
        open={true}
        onOpenChange={vitest.fn()}
        onDelete={vitest.fn()}
        entityName="user"
        itemName="alice@example.com"
      />,
    );

    expect(screen.getByText("alice@example.com")).toBeInTheDocument();
    expect(screen.getByText(/will be deleted forever/)).toBeInTheDocument();
  });

  it("renders multiple item names", () => {
    render(
      <ConfirmDeleteDialog
        open={true}
        onOpenChange={vitest.fn()}
        onDelete={vitest.fn()}
        entityName="3 users"
        itemName={["alice@example.com", "bob@example.com", "carol@example.com"]}
      />,
    );

    expect(screen.getByText("Deleting 3 users")).toBeInTheDocument();
    expect(screen.getByText("alice@example.com")).toBeInTheDocument();
    expect(screen.getByText("bob@example.com")).toBeInTheDocument();
    expect(screen.getByText("carol@example.com")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Delete 3 users" }),
    ).toBeInTheDocument();
  });

  it("ignores the delete button and shows a loader while pending", async () => {
    const user = userEvent.setup();
    const onDelete = vitest.fn();
    render(
      <ConfirmDeleteDialog
        open={true}
        onOpenChange={vitest.fn()}
        onDelete={onDelete}
        entityName="user"
        isPending
      />,
    );

    const deleteButton = screen.getByRole("button", { name: "Delete user" });
    // It stays enabled, because a disabled button loses its focus.
    expect(deleteButton).toBeEnabled();
    expect(screen.getByTestId("buttonPendingLoader")).toBeInTheDocument();

    await user.click(deleteButton);
    expect(deleteButton).toHaveFocus();
    await user.keyboard("{Enter} ");
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("truncates when more than 4 items", () => {
    render(
      <ConfirmDeleteDialog
        open={true}
        onOpenChange={vitest.fn()}
        onDelete={vitest.fn()}
        entityName="6 users"
        itemName={[
          "alice@example.com",
          "bob@example.com",
          "carol@example.com",
          "dave@example.com",
          "eve@example.com",
          "frank@example.com",
        ]}
      />,
    );

    expect(screen.getByText("alice@example.com")).toBeInTheDocument();
    expect(screen.getByText("bob@example.com")).toBeInTheDocument();
    expect(screen.queryByText("carol@example.com")).not.toBeInTheDocument();
    expect(screen.getByText(/and 4 more/)).toBeInTheDocument();
  });

  it("closes without deleting when Enter is pressed right after opening", async () => {
    const user = userEvent.setup();
    const onDelete = vitest.fn();
    const onOpenChange = vitest.fn();
    render(
      <ConfirmDeleteDialog
        open
        onOpenChange={onOpenChange}
        onDelete={onDelete}
        entityName="user"
      />,
    );

    await user.keyboard("{Enter}");

    expect(onDelete).not.toHaveBeenCalled();
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("reaches the delete button with the Tab key and deletes with Enter", async () => {
    const user = userEvent.setup();
    const onDelete = vitest.fn();
    const onOpenChange = vitest.fn();
    render(
      <ConfirmDeleteDialog
        open
        onOpenChange={onOpenChange}
        onDelete={onDelete}
        entityName="user"
      />,
    );

    await user.tab();
    expect(screen.getByRole("button", { name: "Delete user" })).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(onDelete).toHaveBeenCalledOnce();
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it("keeps the cancel button enabled and focused while pending", async () => {
    const user = userEvent.setup();
    const onDelete = vitest.fn();
    const onOpenChange = vitest.fn();
    render(
      <ConfirmDeleteDialog
        open
        onOpenChange={onOpenChange}
        onDelete={onDelete}
        entityName="user"
        isPending
      />,
    );

    const cancelButton = screen.getByRole("button", { name: "Cancel" });
    expect(cancelButton).toBeEnabled();
    expect(cancelButton).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(onDelete).not.toHaveBeenCalled();
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  });

  it("renders a custom cancel label", () => {
    render(
      <ConfirmDeleteDialog
        open
        onDelete={vitest.fn()}
        entityName="user"
        cancelLabel="Keep user"
      />,
    );

    expect(screen.getByRole("button", { name: "Keep user" })).toHaveFocus();
    expect(
      screen.queryByRole("button", { name: "Cancel" }),
    ).not.toBeInTheDocument();
  });

  it("stays open when the overlay is clicked and cancels on Escape", async () => {
    const user = userEvent.setup();
    const onOpenChange = vitest.fn();
    render(
      <ConfirmDeleteDialog
        open
        onOpenChange={onOpenChange}
        onDelete={vitest.fn()}
        entityName="user"
      />,
    );

    expect(
      screen.getByRole("alertdialog", { name: "Deleting user" }),
    ).toBeInTheDocument();

    const overlay = document.querySelector("[data-slot=alert-dialog-overlay]");
    if (!overlay) throw new Error("The overlay is not rendered");
    await user.click(overlay);
    expect(onOpenChange).not.toHaveBeenCalled();

    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  });
});
