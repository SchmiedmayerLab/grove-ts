//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { action } from "storybook/actions";
import { Button } from "@/components/Button";
import { useOpenState } from "@/utils/useOpenState";
import { ConfirmDeleteDialog } from "./ConfirmDeleteDialog";

const meta: Meta<typeof ConfirmDeleteDialog> = {
  title: "Molecules/ConfirmDeleteDialog",
  component: ConfirmDeleteDialog,
};

export default meta;

type Story = StoryObj<typeof ConfirmDeleteDialog>;

export const Default: Story = {
  args: {
    open: true,
    onDelete: action("onDelete"),
    entityName: "user",
    itemName: "example@example.com",
  },
};

export const Plain: Story = {
  args: {
    open: true,
    onDelete: action("onDelete"),
  },
};

export const MultipleItems: Story = {
  args: {
    open: true,
    onDelete: action("onDelete"),
    entityName: "3 users",
    itemName: ["alice@example.com", "bob@example.com", "carol@example.com"],
  },
};

export const MultipleItemsTruncated: Story = {
  args: {
    open: true,
    onDelete: action("onDelete"),
    entityName: "6 users",
    itemName: [
      "alice@example.com",
      "bob@example.com",
      "carol@example.com",
      "dave@example.com",
      "eve@example.com",
      "frank@example.com",
    ],
  },
};

export const MultipleItemsWithoutNames: Story = {
  args: {
    open: true,
    onDelete: action("onDelete"),
    entityName: "5 organizations",
  },
};

export const Pending: Story = {
  args: {
    open: true,
    onDelete: action("onDelete"),
    entityName: "user",
    itemName: "example@example.com",
    isPending: true,
  },
};

const WithTriggerExample = () => {
  const dialog = useOpenState();
  const [isDeleted, setIsDeleted] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4">
      <Button variant="outline" onClick={dialog.open}>
        Delete user
      </Button>
      <p className="text-foreground-muted text-sm" role="status">
        {isDeleted
          ? "example@example.com was deleted."
          : "example@example.com exists."}
      </p>
      <ConfirmDeleteDialog
        open={dialog.isOpen}
        onOpenChange={dialog.setIsOpen}
        entityName="user"
        itemName="example@example.com"
        onDelete={() => {
          setIsDeleted(true);
          dialog.close();
        }}
      />
    </div>
  );
};

/**
 * The dialog opens with focus on the cancel button,
 * so pressing Enter again closes it without deleting.
 * Deleting takes a Tab to the delete button first.
 */
export const WithTrigger: Story = {
  render: () => <WithTriggerExample />,
};
