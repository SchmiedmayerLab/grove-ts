//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Class names that DropdownMenu and ContextMenu share.
 * Each menu adds the height limit with its own Radix variable.
 */
export const menuClasses = {
  content:
    "animate-entrance-fade-slide bg-overlay text-foreground z-50 min-w-32 overflow-x-hidden overflow-y-auto rounded-md border p-1",
  item: "focus:bg-overlay-highlight relative flex cursor-default items-center gap-2 rounded-xs px-2 py-1.5 text-sm outline-hidden transition select-none data-disabled:pointer-events-none data-disabled:opacity-50 **:[svg]:size-4",
  dangerItem: "text-danger-text focus:bg-danger-subtle focus:text-danger-text",
  subTrigger:
    "focus:bg-overlay-highlight data-[state=open]:bg-overlay-highlight flex cursor-default items-center gap-2 rounded-xs px-2 py-1.5 text-sm outline-hidden select-none **:[svg]:size-4",
  indicatorItem:
    "focus:bg-overlay-highlight relative flex cursor-default items-center rounded-xs py-1.5 pr-2 pl-8 text-sm outline-hidden transition select-none data-disabled:pointer-events-none data-disabled:opacity-50",
  indicator: "absolute left-2 flex size-3.5 items-center justify-center",
  label: "px-2 py-1.5 text-sm font-semibold",
  separator: "bg-neutral-subtle -mx-1 my-1 h-px",
  shortcut: "ml-auto text-xs tracking-widest opacity-60",
  inset: "pl-8",
} as const;
