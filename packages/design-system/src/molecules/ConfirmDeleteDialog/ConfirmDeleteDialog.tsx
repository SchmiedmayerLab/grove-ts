//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { ComponentProps, MouseEventHandler, ReactNode } from "react";
import { nodeArgument, useGroveTranslations } from "@/messages/messages";
import { Button } from "../../components/Button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/Dialog";

const maxVisibleItems = 4;

export interface ConfirmDeleteDialogProps extends ComponentProps<
  typeof Dialog
> {
  /**
   * Name of the entity type being deleted.
   * Provide in singular or plural form as appropriate for the context.
   * @example "user" — when deleting a single user
   * @example "3 users" — when deleting multiple users
   */
  entityName?: ReactNode;
  /**
   * Distinctive item identifier(s) shown before confirming deletion.
   * Pass a single value or an array for bulk deletion.
   * When more than 4 items are provided, only the first 2 are listed
   * followed by "and N more".
   * @example "example@example.com"
   * @example ["alice@example.com", "bob@example.com"]
   */
  itemName?: ReactNode | ReactNode[];
  onDelete: MouseEventHandler;
  /**
   * Reflects that the delete operation is in progress.
   * When true, the delete button shows a loader and is disabled
   * to prevent duplicate submissions.
   * @default undefined
   */
  isPending?: boolean;
}

interface ItemNamesProps {
  itemNames: ReactNode[];
}

const ItemNames = ({ itemNames }: ItemNamesProps) => {
  const t = useGroveTranslations();
  const showTruncated = itemNames.length > maxVisibleItems;
  const visibleItems = showTruncated ? itemNames.slice(0, 2) : itemNames;
  const remainingCount = itemNames.length - visibleItems.length;

  const items = nodeArgument(
    visibleItems.map((name, index) => (
      // The public API accepts arbitrary React nodes, which do not have stable semantic keys.
      // eslint-disable-next-line @eslint-react/no-array-index-key
      <span key={index}>
        {index > 0 && ", "}
        <b className="text-foreground font-medium">{name}</b>
      </span>
    )),
  );

  return (
    <>
      <br />
      {showTruncated
        ? t.rich("confirmDeleteDialog.itemsTruncated", {
            items,
            count: String(remainingCount),
          })
        : t.rich("confirmDeleteDialog.items", { items })}
    </>
  );
};

/**
 * A dialog component for confirming destructive actions like deletion.
 * Built on top of the Dialog component, it provides a consistent interface
 * for confirming irreversible actions.
 *
 * Supports both single and bulk deletion via the `itemName` prop.
 *
 * @example Single item
 * ```tsx
 * <ConfirmDeleteDialog
 *   entityName="user"
 *   itemName="john@example.com"
 *   onDelete={handleDelete}
 *   open={isOpen}
 *   onOpenChange={setIsOpen}
 * />
 * ```
 *
 * @example Multiple items
 * ```tsx
 * <ConfirmDeleteDialog
 *   entityName="3 users"
 *   itemName={["alice@example.com", "bob@example.com", "carol@example.com"]}
 *   onDelete={handleDelete}
 *   open={isOpen}
 *   onOpenChange={setIsOpen}
 * />
 * ```
 */
export const ConfirmDeleteDialog = ({
  entityName,
  itemName,
  onDelete,
  isPending,
  ...props
}: ConfirmDeleteDialogProps) => {
  const t = useGroveTranslations();
  const entityNameArgument = nodeArgument(entityName);
  let itemNames: ReactNode[] | null = null;
  if (itemName) itemNames = Array.isArray(itemName) ? itemName : [itemName];

  return (
    <Dialog {...props}>
      <DialogContent data-slot="confirm-delete-dialog">
        <DialogHeader>
          <DialogTitle>
            {t.rich("confirmDeleteDialog.title", {
              entityName: entityNameArgument,
            })}
          </DialogTitle>
          <DialogDescription>
            {t("confirmDeleteDialog.description")}
            {itemNames && <ItemNames itemNames={itemNames} />}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            onClick={onDelete}
            variant="destructive"
            isPending={isPending}
            disabled={isPending}
          >
            {t.rich("confirmDeleteDialog.confirm", {
              entityName: entityNameArgument,
            })}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
