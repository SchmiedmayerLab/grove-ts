//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta } from "@storybook/react";
import { Copy, Trash2 } from "lucide-react";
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
} from "./ContextMenu";

const meta: Meta<typeof ContextMenu> = {
  title: "Components/ContextMenu",
  component: ContextMenu,
};

export default meta;

/**
 * Right-click the area, or focus it and press the context menu key or Shift+F10.
 */
export const Default = () => (
  <ContextMenu>
    <ContextMenuTrigger asChild>
      <button
        type="button"
        className="focus-ring flex h-32 w-64 items-center justify-center rounded-md border border-dashed text-sm"
      >
        Right-click here
      </button>
    </ContextMenuTrigger>
    <ContextMenuContent aria-label="Item actions">
      <ContextMenuItem>
        <Copy />
        Duplicate
        <ContextMenuShortcut>⌘D</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuSub>
        <ContextMenuSubTrigger>Add</ContextMenuSubTrigger>
        <ContextMenuSubContent>
          <ContextMenuLabel>Questions</ContextMenuLabel>
          <ContextMenuItem>Text</ContextMenuItem>
          <ContextMenuItem>Number</ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
      <ContextMenuItem disabled>Move up</ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem variant="destructive">
        <Trash2 />
        Delete
      </ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
);
