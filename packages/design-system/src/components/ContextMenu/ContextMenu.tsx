//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Check, ChevronRight, Circle } from "lucide-react";
import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import type { ComponentProps, MouseEvent } from "react";
import { usePortalContainer } from "@/GroveProvider";
import { cn } from "@/utils/className";
import { menuClasses } from "../DropdownMenu/menuClasses";

/**
 * Root of a context menu: a menu that opens at the pointer on a right click,
 * or at the focused element with the context menu key or Shift+F10.
 * It shares its styles with {@link DropdownMenu}.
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
 * Container for radio items. Allows one selection among its items.
 */
export const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;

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

type ContextMenuContentProps = ComponentProps<
  typeof ContextMenuPrimitive.Content
> & {
  /**
   * Controls the portal's container.
   * Defaults to the portal container of the nearest themed `GroveProvider`, or `document.body`.
   * Pass `null` to render the menu in place.
   */
  container?: HTMLElement | null;
};

/**
 * The menu itself. It scrolls when it is taller than the space available.
 */
export const ContextMenuContent = ({
  className,
  container,
  onContextMenu,
  ...props
}: ContextMenuContentProps) => {
  const content = (
    <ContextMenuPrimitive.Content
      data-slot="context-menu-content"
      className={cn(
        menuClasses.content,
        "max-h-(--radix-context-menu-content-available-height)",
        className,
      )}
      onContextMenu={containContextMenu(onContextMenu)}
      {...props}
    />
  );
  return container === null ? (
    content
  ) : (
    <ContextMenuPortal container={container}>{content}</ContextMenuPortal>
  );
};

export interface ContextMenuItemProps extends ComponentProps<
  typeof ContextMenuPrimitive.Item
> {
  /**
   * `destructive` shows the item in the destructive color, for actions such as deleting.
   *
   * @default "default"
   */
  variant?: "default" | "destructive";
  /**
   * Indents the item to line up with checkbox and radio items.
   */
  inset?: boolean;
}

/**
 * A menu entry. `onSelect` runs when it is chosen with the pointer or the keyboard.
 */
export const ContextMenuItem = ({
  className,
  variant = "default",
  inset,
  ...props
}: ContextMenuItemProps) => (
  <ContextMenuPrimitive.Item
    data-slot="context-menu-item"
    data-variant={variant}
    className={cn(
      menuClasses.item,
      variant === "destructive" && menuClasses.destructiveItem,
      inset && menuClasses.inset,
      className,
    )}
    {...props}
  />
);

/**
 * A menu entry with a checkmark that toggles.
 */
export const ContextMenuCheckboxItem = ({
  className,
  children,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>) => (
  <ContextMenuPrimitive.CheckboxItem
    data-slot="context-menu-checkbox-item"
    className={cn(menuClasses.indicatorItem, className)}
    {...props}
  >
    <span className={menuClasses.indicator}>
      <ContextMenuPrimitive.ItemIndicator>
        <Check className="size-4" />
      </ContextMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitive.CheckboxItem>
);

/**
 * A menu entry with a dot, one of a {@link ContextMenuRadioGroup}.
 */
export const ContextMenuRadioItem = ({
  className,
  children,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.RadioItem>) => (
  <ContextMenuPrimitive.RadioItem
    data-slot="context-menu-radio-item"
    className={cn(menuClasses.indicatorItem, className)}
    {...props}
  >
    <span className={menuClasses.indicator}>
      <ContextMenuPrimitive.ItemIndicator>
        <Circle className="size-2 fill-current" />
      </ContextMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitive.RadioItem>
);

/**
 * Entry that opens a submenu. Shows a chevron after its content.
 */
export const ContextMenuSubTrigger = ({
  className,
  inset,
  children,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {
  inset?: boolean;
}) => (
  <ContextMenuPrimitive.SubTrigger
    data-slot="context-menu-sub-trigger"
    className={cn(
      menuClasses.subTrigger,
      inset && menuClasses.inset,
      className,
    )}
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
      className={cn(
        menuClasses.content,
        "max-h-(--radix-context-menu-content-available-height)",
        className,
      )}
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
  inset,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Label> & {
  inset?: boolean;
}) => (
  <ContextMenuPrimitive.Label
    data-slot="context-menu-label"
    className={cn(menuClasses.label, inset && menuClasses.inset, className)}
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
    className={cn(menuClasses.separator, className)}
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
    className={cn(menuClasses.shortcut, className)}
    {...props}
  />
);
