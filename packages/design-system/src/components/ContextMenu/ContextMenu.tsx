//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Check, ChevronRight, Circle } from "lucide-react";
import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import {
  type ComponentProps,
  type MouseEvent,
  type PointerEvent,
  createContext,
  use,
} from "react";
import { usePortalContainer } from "@/GroveProvider";
import type { MenuItemIntent } from "@/theme/intents";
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
 *     <button type="button">Row</button>
 *   </ContextMenuTrigger>
 *   <ContextMenuContent aria-label="Row actions">
 *     <ContextMenuItem onSelect={duplicate}>
 *       <Copy />
 *       Duplicate
 *       <ContextMenuShortcut>⌘D</ContextMenuShortcut>
 *     </ContextMenuItem>
 *     <ContextMenuSeparator />
 *     <ContextMenuItem intent="danger" onSelect={remove}>Delete</ContextMenuItem>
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
 * Renders menu content in a portal, inside the `root` of the nearest `GroveProvider` or `document.body`.
 */
export const ContextMenuPortal = ({
  container,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Portal>) => (
  <ContextMenuPrimitive.Portal
    container={usePortalContainer(container)}
    {...props}
  />
);

/** The portal container of the enclosing menu, which its submenus use as well. */
const ContainerContext = createContext<HTMLElement | null | undefined>(
  undefined,
);

type MenuEventProps = Pick<
  ComponentProps<typeof ContextMenuPrimitive.Content>,
  "onContextMenu" | "onPointerDown"
>;

/**
 * Keeps a right-click or long press on an open menu from opening another menu: the browser's
 * own, or that of a trigger around this menu, which React also notifies through the portal.
 * Radix ignores both events for a trigger once their default is prevented.
 */
const containMenuEvents = ({
  onContextMenu,
  onPointerDown,
}: MenuEventProps): MenuEventProps => ({
  onContextMenu: (event: MouseEvent<HTMLDivElement>) => {
    onContextMenu?.(event);
    event.preventDefault();
    event.stopPropagation();
  },
  onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event);
    // A long press starts with a touch or pen; clicks and scrolling keep working.
    if (event.pointerType !== "mouse") event.preventDefault();
  },
});

const contentClassName = cn(
  menuClasses.content,
  "max-h-(--radix-context-menu-content-available-height) shadow-md",
);

type ContextMenuContentProps = ComponentProps<
  typeof ContextMenuPrimitive.Content
> & {
  /**
   * Controls the portal's container. Submenus use the same container.
   * Defaults to the `root` of the nearest `GroveProvider`, or `document.body`.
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
  onPointerDown,
  ...props
}: ContextMenuContentProps) => {
  const content = (
    <ContainerContext value={container}>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        className={cn(contentClassName, className)}
        {...containMenuEvents({ onContextMenu, onPointerDown })}
        {...props}
      />
    </ContainerContext>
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
   * `danger` shows the item in the danger color, for actions such as deleting.
   *
   * @default "neutral"
   */
  intent?: MenuItemIntent;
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
  intent = "neutral",
  inset,
  ...props
}: ContextMenuItemProps) => (
  <ContextMenuPrimitive.Item
    data-slot="context-menu-item"
    data-intent={intent}
    className={cn(
      menuClasses.item,
      intent === "danger" &&
        "text-danger-text focus:text-danger-text **:[svg]:text-danger-text",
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
      "data-disabled:pointer-events-none data-disabled:opacity-50",
      inset && menuClasses.inset,
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto" />
  </ContextMenuPrimitive.SubTrigger>
);

type ContextMenuSubContentProps = ComponentProps<
  typeof ContextMenuPrimitive.SubContent
> & {
  /**
   * Controls the portal's container, that of the enclosing menu by default.
   * Pass `null` to render the submenu in place.
   */
  container?: HTMLElement | null;
};

/**
 * Content of a submenu. It scrolls when it is taller than the space available.
 */
export const ContextMenuSubContent = ({
  className,
  container: ownContainer,
  onContextMenu,
  onPointerDown,
  ...props
}: ContextMenuSubContentProps) => {
  const menuContainer = use(ContainerContext);
  const container = ownContainer === undefined ? menuContainer : ownContainer;
  const content = (
    <ContainerContext value={container}>
      <ContextMenuPrimitive.SubContent
        data-slot="context-menu-sub-content"
        className={cn(contentClassName, className)}
        {...containMenuEvents({ onContextMenu, onPointerDown })}
        {...props}
      />
    </ContainerContext>
  );
  return container === null ? (
    content
  ) : (
    <ContextMenuPortal container={container}>{content}</ContextMenuPortal>
  );
};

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
