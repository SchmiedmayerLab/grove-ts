//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta } from "@storybook/react";
import { Archive, FileText, UserMinus } from "lucide-react";
import { useIsDocs } from "@/tests/storybook";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../DropdownMenu";
import {
  DropdownMenuDeleteItem,
  DropdownMenuEditItem,
  DropdownMenuOpenItem,
  DropdownMenuRenameItem,
} from "./DropdownMenuActionItems";

const meta: Meta = {
  title: "Components/DropdownMenu/DropdownMenuActionItems",
};

export default meta;

/**
 * Storybook in Docs view needs couple adjustments to provide good overview behavior.
 */
const useProps = () => {
  const isDocs = useIsDocs();
  return {
    menu: {
      modal: !isDocs,
    },
    content: {
      container: isDocs ? null : undefined,
      avoidCollisions: isDocs ? false : undefined,
    },
  };
};

/**
 * Each action item renders its default icon and label.
 * The delete item uses the `danger` intent of `DropdownMenuItem`.
 */
export const Default = () => {
  const props = useProps();
  return (
    <div style={{ minHeight: 180 }}>
      <DropdownMenu open={true} {...props.menu}>
        <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
        <DropdownMenuContent className="w-40" {...props.content}>
          <DropdownMenuOpenItem />
          <DropdownMenuEditItem />
          <DropdownMenuRenameItem />
          <DropdownMenuSeparator />
          <DropdownMenuDeleteItem />
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

/**
 * `children` replaces the label and `icon` replaces the icon.
 * Pass `icon={null}` to render no icon.
 * Other actions use `DropdownMenuItem` directly; with `intent="danger"` they look like the delete item.
 */
export const CustomLabelAndIcon = () => {
  const props = useProps();
  return (
    <div style={{ minHeight: 210 }}>
      <DropdownMenu open={true} {...props.menu}>
        <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
        <DropdownMenuContent className="w-48" {...props.content}>
          <DropdownMenuOpenItem icon={<FileText />}>
            Open report
          </DropdownMenuOpenItem>
          <DropdownMenuRenameItem>Rename study</DropdownMenuRenameItem>
          <DropdownMenuItem>
            <Archive />
            Archive
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem intent="danger">
            <UserMinus />
            Remove member
          </DropdownMenuItem>
          <DropdownMenuDeleteItem>Delete study</DropdownMenuDeleteItem>
          <DropdownMenuDeleteItem icon={null}>
            Delete without icon
          </DropdownMenuDeleteItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
