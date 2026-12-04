//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Check, ChevronRight, Circle } from "lucide-react";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { usePortalContainer } from "@/GroveProvider";
import type { MenuItemIntent } from "@/theme/intents";
import { cn } from "@/utils/className";
import { menuClasses } from "./menuClasses";

/**
 * Root container for DropdownMenu components.
 * Controls the open state of the dropdown menu.
 *
 * Built on top of [Radix UI Dropdown](https://www.radix-ui.com/primitives/docs/components/dropdown-menu).
 */
export const DropdownMenu = DropdownMenuPrimitive.Root;

/**
 * Element that toggles the dropdown menu.
 * Must be wrapped in the DropdownMenu component.
 *
 * @example
 * ```tsx
 * // renders Button as trigger
 * <DropdownMenuTrigger asChild>
 *   <Button variant="outline">Trigger</Button>
 * </DropdownMenuTrigger>
 * ```
 */
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

/**
 * Groups multiple menu items together.
 * Useful for organizing related menu options.
 */
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;

/**
 * Renders dropdown content in a portal, inside the `root` of the nearest `GroveProvider` or `document.body`.
 */
export const DropdownMenuPortal = ({
  container,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Portal>) => (
  <DropdownMenuPrimitive.Portal
    container={usePortalContainer(container)}
    {...props}
  />
);

/**
 * Creates a submenu within a dropdown menu.
 * Useful for nested navigation structures.
 */
export const DropdownMenuSub = DropdownMenuPrimitive.Sub;

/**
 * Container for radio items in a dropdown menu.
 * Allows for mutually exclusive selection of options.
 */
export const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

/**
 * Trigger element for a submenu within a dropdown.
 * Displays a chevron icon to indicate nested content.
 */
export const DropdownMenuSubTrigger = ({
  className,
  inset,
  children,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean;
}) => (
  <DropdownMenuPrimitive.SubTrigger
    data-slot="dropdown-menu-sub-trigger"
    className={cn(
      menuClasses.subTrigger,
      inset && menuClasses.inset,
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto size-4" />
  </DropdownMenuPrimitive.SubTrigger>
);

/**
 * Content container for submenu items.
 */
export const DropdownMenuSubContent = ({
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.SubContent>) => (
  <DropdownMenuPrimitive.SubContent
    data-slot="dropdown-menu-sub-content"
    className={cn(
      menuClasses.content,
      "max-h-(--radix-dropdown-menu-content-available-height)",
      className,
    )}
    {...props}
  />
);

type DropdownMenuContentProps = ComponentProps<
  typeof DropdownMenuPrimitive.Content
> & {
  /**
   * Controls Portal's container.
   * Defaults to the `root` of the nearest `GroveProvider`, or `document.body`.
   * Pass `null` to disable portal.
   */
  container?: HTMLElement | null;
};

/**
 * Displays the main content of a dropdown menu.
 *
 * @example
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger>Open</DropdownMenuTrigger>
 *   <DropdownMenuContent>
 *     <DropdownMenuItem>Item</DropdownMenuItem>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 * ```
 *
 * @example
 * ```tsx
 * // Render inline without portal
 * <DropdownMenuContent container={null}>
 *   <DropdownMenuItem>Item</DropdownMenuItem>
 * </DropdownMenuContent>
 * ```
 */
export const DropdownMenuContent = ({
  className,
  container,
  sideOffset = 4,
  ...props
}: DropdownMenuContentProps) => {
  const content = (
    <DropdownMenuPrimitive.Content
      data-slot="dropdown-menu-content"
      sideOffset={sideOffset}
      className={cn(
        menuClasses.content,
        "shadow-md",
        "max-h-(--radix-dropdown-menu-content-available-height)",
        className,
      )}
      {...props}
    />
  );
  return container === null ? (
    content
  ) : (
    <DropdownMenuPortal container={container}>{content}</DropdownMenuPortal>
  );
};

export interface DropdownMenuItemProps extends ComponentProps<
  typeof DropdownMenuPrimitive.Item
> {
  /**
   * Indents the item to align it with items that have a leading indicator.
   */
  inset?: boolean;
  /**
   * Controls the meaning of the item, and with it the color.
   * - `neutral`: regular action.
   * - `danger`: action that deletes or irreversibly changes data, rendered in the danger color.
   *   Keep an icon or a clear label on the item, so the color is never the only cue.
   *
   * @default "neutral"
   */
  intent?: MenuItemIntent;
}

/**
 * Standard menu item for dropdown menus.
 * Renders a selectable option.
 *
 * For common actions with a default icon and label, see {@link DropdownMenuOpenItem}, {@link DropdownMenuEditItem}, {@link DropdownMenuRenameItem}, and {@link DropdownMenuDeleteItem}.
 *
 * @example
 * ```tsx
 * <DropdownMenuItem onClick={() => signOut()}>
 *   <LogOut />
 *   Sign out
 * </DropdownMenuItem>
 * ```
 *
 * @example
 * ```tsx
 * // as link
 * <DropdownMenuItem asChild>
 *   <Link href="/account">
 *     Account
 *   </Link>
 * </DropdownMenuItem>
 * ```
 *
 * @example
 * ```tsx
 * // destructive action
 * <DropdownMenuItem intent="danger" onSelect={removeDialog.open}>
 *   <UserMinus />
 *   Remove member
 * </DropdownMenuItem>
 * ```
 */
export const DropdownMenuItem = ({
  className,
  inset,
  intent = "neutral",
  ...props
}: DropdownMenuItemProps) => (
  <DropdownMenuPrimitive.Item
    data-slot="dropdown-menu-item"
    data-intent={intent}
    className={cn(
      menuClasses.item,
      intent === "danger" && menuClasses.dangerItem,
      inset && menuClasses.inset,
      className,
    )}
    {...props}
  />
);

/**
 * Checkbox menu item for dropdown menus.
 * Displays a checkmark when selected.
 * Supports three states: checked, unchecked, and indeterminate.
 *
 * @example
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuContent>
 *     <DropdownMenuCheckboxItem checked={isChecked} onCheckedChange={setIsChecked}>
 *       Show notifications
 *     </DropdownMenuCheckboxItem>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 * ```
 */
export const DropdownMenuCheckboxItem = ({
  className,
  children,
  checked,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) => (
  <DropdownMenuPrimitive.CheckboxItem
    data-slot="dropdown-menu-checkbox-item"
    className={cn(menuClasses.indicatorItem, className)}
    checked={checked}
    {...props}
  >
    <span className={menuClasses.indicator}>
      <DropdownMenuPrimitive.ItemIndicator>
        <Check className="size-4" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.CheckboxItem>
);
/**
 * Radio menu item for dropdown menus.
 * Displays a filled circle when selected.
 * Must be used inside a DropdownMenuRadioGroup.
 *
 * @example
 * ```tsx
 * <DropdownMenuRadioGroup value={value} onValueChange={setValue}>
 *   <DropdownMenuRadioItem value="option1">Option 1</DropdownMenuRadioItem>
 *   <DropdownMenuRadioItem value="option2">Option 2</DropdownMenuRadioItem>
 * </DropdownMenuRadioGroup>
 * ```
 */
export const DropdownMenuRadioItem = ({
  className,
  children,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) => (
  <DropdownMenuPrimitive.RadioItem
    data-slot="dropdown-menu-radio-item"
    className={cn(menuClasses.indicatorItem, className)}
    {...props}
  >
    <span className={menuClasses.indicator}>
      <DropdownMenuPrimitive.ItemIndicator>
        <Circle className="size-2 fill-current" />
      </DropdownMenuPrimitive.ItemIndicator>
    </span>
    {children}
  </DropdownMenuPrimitive.RadioItem>
);

type DropdownMenuLabelProps = ComponentProps<
  typeof DropdownMenuPrimitive.Label
> & {
  inset?: boolean;
};

/**
 * Non-interactive label element for dropdown menus.
 * Useful for creating section headers or group titles within the menu.
 *
 * @example
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuContent>
 *     <DropdownMenuLabel>Account</DropdownMenuLabel>
 *     <DropdownMenuItem>Profile</DropdownMenuItem>
 *     <DropdownMenuItem>Settings</DropdownMenuItem>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 * ```
 */
export const DropdownMenuLabel = ({
  className,
  inset,
  ...props
}: DropdownMenuLabelProps) => (
  <DropdownMenuPrimitive.Label
    data-slot="dropdown-menu-label"
    className={cn(menuClasses.label, inset && menuClasses.inset, className)}
    {...props}
  />
);

/**
 * Visual separator line for dropdown menus.
 * Creates a horizontal rule to divide sections within the menu.
 *
 * @example
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuContent>
 *     <DropdownMenuItem>Profile</DropdownMenuItem>
 *     <DropdownMenuSeparator />
 *     <DropdownMenuItem>Settings</DropdownMenuItem>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 * ```
 */
export const DropdownMenuSeparator = ({
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Separator>) => (
  <DropdownMenuPrimitive.Separator
    data-slot="dropdown-menu-separator"
    className={cn(menuClasses.separator, className)}
    {...props}
  />
);

/**
 * Displays keyboard shortcut hints in dropdown menu items.
 * Renders with subtle styling to indicate keyboard commands without overwhelming the UI.
 *
 * @example
 * ```tsx
 * <DropdownMenuItem>
 *   New File
 *   <DropdownMenuShortcut>⌘N</DropdownMenuShortcut>
 * </DropdownMenuItem>
 * ```
 */
export const DropdownMenuShortcut = ({
  className,
  ...props
}: ComponentProps<"span">) => (
  <span
    data-slot="dropdown-menu-shortcut"
    className={cn(menuClasses.shortcut, className)}
    {...props}
  />
);
