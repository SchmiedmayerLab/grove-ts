//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Command as CommandPrimitive } from "cmdk";
import { Search, SearchX } from "lucide-react";
import type { ComponentProps } from "react";
import {
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/Dialog";
import { useGroveTranslations } from "@/messages/messages";
import { cn } from "@/utils/className";

/**
 * Root command component built on top of [cmdk](https://github.com/pacocoursey/cmdk).
 *
 * Provides the container and base styles. Compose with {@link CommandInput}, {@link CommandList},
 * {@link CommandGroup}, {@link CommandItem}, {@link CommandSeparator}, {@link CommandEmpty}, and {@link CommandShortcut}.
 *
 * @example
 * ```tsx
 * // Basic searchable list
 * <Command>
 *   <CommandInput placeholder="Search..." />
 *   <CommandList>
 *     <CommandEmpty>No results found.</CommandEmpty>
 *     <CommandGroup heading="Suggestions">
 *       <CommandItem>Calendar</CommandItem>
 *       <CommandItem>
 *         Calculator
 *         <CommandShortcut>⌘K</CommandShortcut>
 *       </CommandItem>
 *     </CommandGroup>
 *     <CommandSeparator />
 *     <CommandGroup heading="Settings">
 *       <CommandItem>Profile</CommandItem>
 *       <CommandItem>Billing</CommandItem>
 *     </CommandGroup>
 *   </CommandList>
 * </Command>
 * ```
 */
export const Command = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive>) => (
  <CommandPrimitive
    data-slot="command"
    className={cn(
      "bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md",
      className,
    )}
    {...props}
  />
);

interface CommandDialogContentProps extends ComponentProps<
  typeof DialogContent
> {
  /**
   * Accessible title announced by screen readers. Visually hidden.
   * @default "Command Palette"
   */
  title?: string;
  /**
   * Accessible description announced by screen readers. Visually hidden.
   * @default "Search for a command to run..."
   */
  description?: string;
}

/**
 * Command dialog content composed of {@link DialogContent} and {@link Command}.
 *
 * Use this inside your own Dialog wrapper for maximum composability.
 * The {@link CommandDialogContentProps#title|title} and {@link CommandDialogContentProps#description|description} are announced to assistive tech but are visually hidden.
 *
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false);
 * <Dialog open={open} onOpenChange={setOpen}>
 *   <CommandDialogContent title="Command Palette">
 *     <CommandInput placeholder="Search..." />
 *     <CommandList>
 *       <CommandGroup heading="Files">
 *         <CommandItem>Open Recent</CommandItem>
 *       </CommandGroup>
 *     </CommandList>
 *   </CommandDialogContent>
 * </Dialog>
 * ```
 */
export const CommandDialogContent = ({
  title,
  description,
  children,
  className,
  ...props
}: CommandDialogContentProps) => {
  const t = useGroveTranslations();
  return (
    <DialogContent className={cn("overflow-hidden p-0", className)} {...props}>
      {/* Hidden header elements to improve a11y */}
      <DialogTitle className="sr-only">
        {title ?? t("command.dialogTitle")}
      </DialogTitle>
      <DialogDescription className="sr-only">
        {description ?? t("command.dialogDescription")}
      </DialogDescription>
      <Command
        className={cn(
          "**:[[cmdk-group-heading]]:text-muted-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:font-medium",
          "**:[[cmdk-group]]:px-2 **:[[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0",
          "**:data-[slot=command-input-wrapper]:h-12 **:[[cmdk-input-wrapper]_svg]:h-5 **:[[cmdk-input-wrapper]_svg]:w-5 **:[[cmdk-input]]:h-12",
          "**:[[cmdk-item]]:px-2 **:[[cmdk-item]]:py-3",
          "**:[[cmdk-item]_svg]:h-5 **:[[cmdk-item]_svg]:w-5",
        )}
      >
        {children}
      </Command>
    </DialogContent>
  );
};

/**
 * Search input with an inline search icon and bottom border.
 *
 * Place inside {@link Command} (or compose with {@link Dialog} using {@link CommandDialogContent}) to filter list items automatically.
 *
 * @example
 * ```tsx
 * <Command>
 *   <CommandInput placeholder="Search..." />
 *   <CommandList>
 *     <CommandItem>Calendar</CommandItem>
 *     <CommandItem>Calculator</CommandItem>
 *   </CommandList>
 * </Command>
 * ```
 */
export const CommandInput = ({
  className,
  placeholder,
  ...props
}: ComponentProps<typeof CommandPrimitive.Input>) => {
  const t = useGroveTranslations();
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex h-9 items-center gap-2 border-b px-3"
    >
      <Search className="size-4 shrink-0 opacity-50" />
      <CommandPrimitive.Input
        data-slot="command-input"
        placeholder={placeholder ?? t("command.searchPlaceholder")}
        className={cn(
          "placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </div>
  );
};

/**
 * Scrollable list container for groups and items.
 *
 * Must wrap {@link CommandGroup}, {@link CommandItem}, {@link CommandEmpty}, and {@link CommandSeparator}.
 *
 * @example
 * ```tsx
 * <CommandList>
 *   <CommandEmpty>No results</CommandEmpty>
 *   <CommandGroup heading="General">
 *     <CommandItem>Open</CommandItem>
 *   </CommandGroup>
 * </CommandList>
 * ```
 */
export const CommandList = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.List>) => {
  const t = useGroveTranslations();
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      label={t("command.suggestions")}
      className={cn(
        "max-h-75 scroll-py-1 overflow-x-hidden overflow-y-auto",
        className,
      )}
      {...props}
    />
  );
};

/**
 * Displayed when there are no results.
 *
 * @example
 * ```tsx
 * <CommandList>
 *   <CommandEmpty>No results found.</CommandEmpty>
 * </CommandList>
 * ```
 */
export const CommandEmpty = ({
  className,
  children,
  ...props
}: ComponentProps<typeof CommandPrimitive.Empty>) => {
  const t = useGroveTranslations();
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn(
        "text-muted-foreground flex items-center justify-center gap-2 py-6 text-center text-sm",
        className,
      )}
      {...props}
    >
      <SearchX className="size-4" />
      {children === undefined ? t("command.empty") : children}
    </CommandPrimitive.Empty>
  );
};

/**
 * Group container with heading support.
 *
 * @example
 * ```tsx
 * <CommandList>
 *   <CommandGroup heading="Suggestions">
 *     <CommandItem>Calendar</CommandItem>
 *   </CommandGroup>
 * </CommandList>
 * ```
 */
export const CommandGroup = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Group>) => (
  <CommandPrimitive.Group
    data-slot="command-group"
    className={cn(
      "text-foreground **:[[cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium",
      className,
    )}
    {...props}
  />
);

/**
 * Visual separator between items/groups.
 *
 * @example
 * ```tsx
 * <CommandList>
 *   <CommandGroup heading="General" />
 *   <CommandSeparator />
 *   <CommandGroup heading="Settings" />
 * </CommandList>
 * ```
 */
export const CommandSeparator = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Separator>) => (
  <CommandPrimitive.Separator
    data-slot="command-separator"
    className={cn("bg-border -mx-1 h-px", className)}
    {...props}
  />
);

/**
 * Selectable item row.
 *
 * @example
 * ```tsx
 * <CommandItem>
 *   Open File
 *   <CommandShortcut>⌘O</CommandShortcut>
 * </CommandItem>
 * ```
 */
export const CommandItem = ({
  className,
  ...props
}: ComponentProps<typeof CommandPrimitive.Item>) => (
  <CommandPrimitive.Item
    data-slot="command-item"
    className={cn(
      "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground **:[svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 **:[svg]:pointer-events-none **:[svg]:shrink-0 **:[svg:not([class*='size-'])]:size-4",
      className,
    )}
    {...props}
  />
);

/**
 * Right-aligned keyboard shortcut hint.
 *
 * @example
 * ```tsx
 * <CommandItem>
 *   Preferences
 *   <CommandShortcut>⌘,</CommandShortcut>
 * </CommandItem>
 * ```
 */
export const CommandShortcut = ({
  className,
  ...props
}: ComponentProps<"span">) => (
  <span
    data-slot="command-shortcut"
    className={cn(
      "text-muted-foreground ml-auto text-xs tracking-widest",
      className,
    )}
    {...props}
  />
);
