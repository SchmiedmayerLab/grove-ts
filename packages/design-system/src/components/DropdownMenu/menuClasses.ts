//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Class names that DropdownMenu and ContextMenu share, so both menus look and behave alike.
 * Each menu adds the height limit with its own Radix variable.
 */
export const menuClasses = {
  content:
    "animate-entrance-fade-slide bg-popover text-popover-foreground z-50 min-w-32 overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md",
  item: "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs px-2 py-1.5 text-sm outline-hidden transition select-none data-disabled:pointer-events-none data-disabled:opacity-50 **:[svg]:size-4 **:[svg]:shrink-0",
  destructiveItem:
    "text-destructive focus:text-destructive **:[svg]:text-destructive",
  subTrigger:
    "focus:bg-accent data-[state=open]:bg-accent flex cursor-default items-center gap-2 rounded-xs px-2 py-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 **:[svg]:size-4 **:[svg]:shrink-0",
  indicatorItem:
    "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden transition select-none data-disabled:pointer-events-none data-disabled:opacity-50",
  indicator: "absolute left-2 flex size-3.5 items-center justify-center",
  label: "text-muted-foreground px-2 py-1.5 text-xs font-semibold",
  separator: "bg-border -mx-1 my-1 h-px",
  shortcut: "text-muted-foreground ml-auto pl-4 text-xs",
  inset: "pl-8",
} as const;
