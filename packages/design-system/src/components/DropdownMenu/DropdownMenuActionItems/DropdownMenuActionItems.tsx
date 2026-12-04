//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { ArrowUpRight, Pencil, TextCursorInput, Trash } from "lucide-react";
import { Slot } from "radix-ui";
import type { ReactNode } from "react";
import type { GroveMessages } from "@/messages";
import { useGroveTranslations } from "@/messages/messages";
import { DropdownMenuItem, type DropdownMenuItemProps } from "../DropdownMenu";

export interface DropdownMenuActionItemProps extends DropdownMenuItemProps {
  /**
   * Replaces the default icon of the action.
   * Pass `null` to render the item without an icon.
   */
  icon?: ReactNode;
  /**
   * Replaces the default label of the action.
   * With `asChild`, pass the element to render instead; its own children replace the label.
   */
  children?: ReactNode;
}

interface ActionItemProps extends DropdownMenuActionItemProps {
  messageKey: keyof GroveMessages["dropdownMenu"];
  defaultIcon: ReactNode;
}

const ActionItem = ({
  icon,
  defaultIcon,
  messageKey,
  children,
  ...props
}: ActionItemProps) => {
  const t = useGroveTranslations();
  return (
    <DropdownMenuItem {...props}>
      {/* With `asChild`, the icon and the label are rendered inside the child element. */}
      <Slot.Slottable child={children}>
        {(label) => (
          <>
            {icon === undefined ? defaultIcon : icon}
            {label ?? t(`dropdownMenu.${messageKey}`)}
          </>
        )}
      </Slot.Slottable>
    </DropdownMenuItem>
  );
};

/**
 * Dropdown menu item for opening an entity, like the details of a table row.
 *
 * Built on top of {@link DropdownMenuItem} and accepts all of its props.
 * Renders an icon and the "Open" label by default.
 * The label comes from the `messages` of `GroveProvider`.
 * Replace it with `children` and the icon with {@link DropdownMenuActionItemProps#icon|icon}.
 *
 * @example
 * ```tsx
 * <DropdownMenuOpenItem onSelect={() => openStudy(study.id)} />
 * ```
 *
 * @example
 * ```tsx
 * // as link, with the default icon and label
 * <DropdownMenuOpenItem asChild>
 *   <Link href={`/studies/${study.id}`} />
 * </DropdownMenuOpenItem>
 * ```
 *
 * @example
 * ```tsx
 * // custom label and icon
 * <DropdownMenuOpenItem icon={<FileText />}>Open report</DropdownMenuOpenItem>
 * ```
 */
export const DropdownMenuOpenItem = (props: DropdownMenuActionItemProps) => (
  <ActionItem defaultIcon={<ArrowUpRight />} messageKey="open" {...props} />
);

/**
 * Dropdown menu item for editing an entity.
 *
 * Built on top of {@link DropdownMenuItem} and accepts all of its props.
 * Renders an icon and the "Edit" label by default.
 * The label comes from the `messages` of `GroveProvider`.
 * Replace it with `children` and the icon with {@link DropdownMenuActionItemProps#icon|icon}.
 *
 * @example
 * ```tsx
 * <DropdownMenuEditItem onSelect={() => editDialog.open(appointment)} />
 * ```
 *
 * @example
 * ```tsx
 * // as link to the edit page
 * <DropdownMenuEditItem asChild>
 *   <Link href={`/users/${user.id}`} />
 * </DropdownMenuEditItem>
 * ```
 */
export const DropdownMenuEditItem = (props: DropdownMenuActionItemProps) => (
  <ActionItem defaultIcon={<Pencil />} messageKey="edit" {...props} />
);

/**
 * Dropdown menu item for renaming an entity.
 *
 * Built on top of {@link DropdownMenuItem} and accepts all of its props.
 * Renders an icon and the "Rename" label by default.
 * The label comes from the `messages` of `GroveProvider`.
 * Replace it with `children` and the icon with {@link DropdownMenuActionItemProps#icon|icon}.
 *
 * @example
 * ```tsx
 * <DropdownMenuRenameItem onSelect={renameDialog.open} />
 * ```
 *
 * @example
 * ```tsx
 * // custom label
 * <DropdownMenuRenameItem onSelect={renameDialog.open}>
 *   Rename study
 * </DropdownMenuRenameItem>
 * ```
 */
export const DropdownMenuRenameItem = (props: DropdownMenuActionItemProps) => (
  <ActionItem
    defaultIcon={<TextCursorInput />}
    messageKey="rename"
    {...props}
  />
);

/**
 * Dropdown menu item for deleting an entity.
 *
 * Built on top of {@link DropdownMenuItem} and accepts all of its props.
 * Renders an icon and the "Delete" label by default, with the `danger` {@link DropdownMenuItemProps#intent|intent}.
 * The label comes from the `messages` of `GroveProvider`.
 * Replace it with `children` and the icon with {@link DropdownMenuActionItemProps#icon|icon}.
 *
 * The icon and the label tell the action apart, so the danger color is never the only cue.
 * Selecting the item should ask for confirmation, for example with `ConfirmDeleteDialog`.
 * For other destructive actions, use `DropdownMenuItem` with `intent="danger"`, so they all look the same.
 *
 * @example
 * ```tsx
 * <DropdownMenuDeleteItem onSelect={deleteDialog.open} />
 * ```
 *
 * @example
 * ```tsx
 * // custom label
 * <DropdownMenuDeleteItem onSelect={deleteDialog.open}>
 *   Delete study
 * </DropdownMenuDeleteItem>
 * ```
 */
export const DropdownMenuDeleteItem = (props: DropdownMenuActionItemProps) => (
  <ActionItem
    defaultIcon={<Trash />}
    messageKey="delete"
    intent="danger"
    {...props}
  />
);
