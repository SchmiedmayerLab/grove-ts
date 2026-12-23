//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { ChevronRight } from "lucide-react";
import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import type { ComponentProps, MouseEvent } from "react";
import { usePortalContainer } from "@/GroveProvider";
import { cn } from "@/utils/className";

// The same surface and row styles as DropdownMenu; the content also scrolls within the available height.
const menuSurface =
  "animate-entrance-fade-slide bg-popover text-popover-foreground z-50 max-h-(--radix-context-menu-content-available-height) min-w-32 overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md";

const menuRow =
  "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs px-2 py-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 **:[svg]:size-4 **:[svg]:shrink-0";

/**
 * Root of a context menu: a menu that opens at the pointer on a right click,
 * or at the focused element with the context menu key or Shift+F10.
 *
 * Built on top of [Radix UI Context Menu](https://www.radix-ui.com/primitives/docs/components/context-menu).
 *
 * @example
 * ```tsx
 * <ContextMenu>
 *   <ContextMenuTrigger asChild>
 *     <div tabIndex={0}>Row</div>
 *   </ContextMenuTrigger>
 *   <ContextMenuContent>
 *     <ContextMenuItem onSelect={duplicate}>
 *       <Copy />
 *       Duplicate
 *       <ContextMenuShortcut>⌘D</ContextMenuShortcut>
 *     </ContextMenuItem>
 *     <ContextMenuSeparator />
 *     <ContextMenuItem variant="destructive" onSelect={remove}>Delete</ContextMenuItem>
 *   </ContextMenuContent>
 * </ContextMenu>
 * ```
 */
export const ContextMenu = ContextMenuPrimitive.Root;

/**
 * Area that opens the context menu. Use `asChild` to make an existing element the trigger.
 */
export const ContextMenuTrigger = ContextMenuPrimitive.Trigger;

/**
 * Groups related items.
 */
export const ContextMenuGroup = ContextMenuPrimitive.Group;

/**
 * Root of a submenu, containing a {@link ContextMenuSubTrigger} and a {@link ContextMenuSubContent}.
 */
export const ContextMenuSub = ContextMenuPrimitive.Sub;

/**
 * Portal for menu content, rendering into the themed portal container of the nearest `GroveProvider`.
 */
export const ContextMenuPortal = ({
  container,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Portal>) => {
  const defaultContainer = usePortalContainer();
  return (
    <ContextMenuPrimitive.Portal
      container={container ?? defaultContainer}
      {...props}
    />
  );
};

/**
 * Keeps a right-click inside an open menu from reaching the trigger, which React would
 * otherwise receive through the portal and reopen the menu for.
 */
const containContextMenu =
  (handler?: (event: MouseEvent<HTMLDivElement>) => void) =>
  (event: MouseEvent<HTMLDivElement>) => {
    handler?.(event);
    event.preventDefault();
    event.stopPropagation();
  };

/**
 * The menu itself, rendered in a portal.
 */
export const ContextMenuContent = ({
  className,
  onContextMenu,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Content>) => (
  <ContextMenuPortal>
    <ContextMenuPrimitive.Content
      data-slot="context-menu-content"
      className={cn(menuSurface, className)}
      onContextMenu={containContextMenu(onContextMenu)}
      {...props}
    />
  </ContextMenuPortal>
);

export interface ContextMenuItemProps extends ComponentProps<
  typeof ContextMenuPrimitive.Item
> {
  /**
   * `destructive` shows the item in the destructive color, for actions such as deleting.
   *
   * @default "default"
   */
  variant?: "default" | "destructive";
}

/**
 * A menu entry. `onSelect` runs when it is chosen with the pointer or the keyboard.
 */
export const ContextMenuItem = ({
  className,
  variant = "default",
  ...props
}: ContextMenuItemProps) => (
  <ContextMenuPrimitive.Item
    data-slot="context-menu-item"
    data-variant={variant}
    className={cn(
      menuRow,
      variant === "destructive" &&
        "text-destructive focus:text-destructive **:[svg]:text-destructive",
      className,
    )}
    {...props}
  />
);

/**
 * Entry that opens a submenu. Shows a chevron after its content.
 */
export const ContextMenuSubTrigger = ({
  className,
  children,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.SubTrigger>) => (
  <ContextMenuPrimitive.SubTrigger
    data-slot="context-menu-sub-trigger"
    className={cn(menuRow, "data-[state=open]:bg-accent", className)}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto" />
  </ContextMenuPrimitive.SubTrigger>
);

/**
 * Content of a submenu, rendered in a portal so the parent menu does not clip it.
 */
export const ContextMenuSubContent = ({
  className,
  onContextMenu,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.SubContent>) => (
  <ContextMenuPortal>
    <ContextMenuPrimitive.SubContent
      data-slot="context-menu-sub-content"
      className={cn(menuSurface, className)}
      onContextMenu={containContextMenu(onContextMenu)}
      {...props}
    />
  </ContextMenuPortal>
);

/**
 * Non-interactive heading for a group of items.
 */
export const ContextMenuLabel = ({
  className,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Label>) => (
  <ContextMenuPrimitive.Label
    data-slot="context-menu-label"
    className={cn(
      "text-muted-foreground px-2 py-1.5 text-xs font-semibold",
      className,
    )}
    {...props}
  />
);

/**
 * Line between groups of items.
 */
export const ContextMenuSeparator = ({
  className,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Separator>) => (
  <ContextMenuPrimitive.Separator
    data-slot="context-menu-separator"
    className={cn("bg-border -mx-1 my-1 h-px", className)}
    {...props}
  />
);

/**
 * Keyboard shortcut shown at the end of an item.
 */
export const ContextMenuShortcut = ({
  className,
  ...props
}: ComponentProps<"span">) => (
  <span
    data-slot="context-menu-shortcut"
    className={cn("text-muted-foreground ml-auto pl-4 text-xs", className)}
    {...props}
  />
);
