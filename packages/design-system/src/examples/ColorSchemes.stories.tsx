//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { DatePicker } from "@/components/DatePicker";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/Dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/DropdownMenu";
import {
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverRoot,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/Popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/Select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/Sheet";
import { Toaster, toast } from "@/components/Toaster";
import { Tooltip } from "@/components/Tooltip";
import { GroveProvider, type GroveContextRouter } from "@/GroveProvider";
import type { ColorScheme } from "@/theme/utils";

const router: GroveContextRouter = {
  Link: (props) => <a {...props} />,
};

const buttonVariants = ["solid", "subtle", "outline", "ghost", "link"] as const;
const badgeVariants = ["solid", "subtle", "outline"] as const;
const intents = [
  "neutral",
  "brand",
  "success",
  "warning",
  "danger",
  "info",
] as const;

interface PanelProps {
  colorScheme: ColorScheme;
  /**
   * Renders a Toaster and a button that shows a toast.
   * Toasts are global, so only one panel on a page should have a Toaster.
   */
  toaster?: boolean;
}

/**
 * A part of the page with its own color scheme.
 * The section is the `root` of its provider, so everything it opens through a portal keeps that color scheme.
 */
const Panel = ({ colorScheme, toaster }: PanelProps) => {
  const [root, setRoot] = useState<HTMLElement | null>(null);
  return (
    <GroveProvider router={router} colorScheme={colorScheme} root={root}>
      <section
        ref={setRoot}
        className="bg-page text-foreground flex min-h-80 flex-1 flex-col gap-4 p-8"
        data-testid={`panel-${colorScheme}`}
      >
        <h2 className="text-lg font-semibold capitalize">{colorScheme}</h2>
        <div className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite a participant</DialogTitle>
                <DialogDescription>
                  The dialog and the select inside it use the color scheme of
                  the panel that opened them.
                </DialogDescription>
              </DialogHeader>
              <Select defaultValue="coordinator">
                <SelectTrigger aria-label="Role">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="coordinator">Study coordinator</SelectItem>
                  <SelectItem value="clinician">Clinician</SelectItem>
                  <SelectItem value="participant">Participant</SelectItem>
                </SelectContent>
              </Select>
              <DialogFooter>
                <Button>Send invitation</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Sheet</Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Study settings</SheetTitle>
                <SheetDescription>
                  Sheets slide in with the color scheme of their panel.
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
          <PopoverRoot>
            <PopoverTrigger asChild>
              <Button variant="outline">Popover</Button>
            </PopoverTrigger>
            <PopoverContent arrow>
              <PopoverHeader>
                <PopoverTitle>Enrollment</PopoverTitle>
                <PopoverDescription>184 of 240 participants</PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </PopoverRoot>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Participant</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Open profile</DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>Export</DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                  <DropdownMenuSubContent>
                    <DropdownMenuItem>CSV</DropdownMenuItem>
                    <DropdownMenuItem>FHIR bundle</DropdownMenuItem>
                  </DropdownMenuSubContent>
                </DropdownMenuPortal>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>
          <Tooltip tooltip="Tooltips keep the color scheme of their panel">
            <Button variant="outline">Tooltip</Button>
          </Tooltip>
          {toaster && (
            <Button
              variant="outline"
              onClick={() =>
                toast("Participant enrolled", {
                  description: "The toaster follows the provider it is in.",
                })
              }
            >
              Toast
            </Button>
          )}
        </div>
        <div className="flex max-w-sm flex-col gap-2">
          <Select>
            <SelectTrigger aria-label="Study site">
              <SelectValue placeholder="Study site" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="north">North campus</SelectItem>
              <SelectItem value="south">South campus</SelectItem>
            </SelectContent>
          </Select>
          <DatePicker
            mode="single"
            selected={undefined}
            onSelect={() => undefined}
          />
        </div>
        <h3 className="font-medium">Buttons</h3>
        <div className="grid w-fit grid-cols-5 gap-2">
          {intents.flatMap((intent) =>
            buttonVariants.map((variant) => (
              <Button
                key={`${intent}-${variant}`}
                variant={variant}
                intent={intent}
                size="sm"
              >
                {intent}
              </Button>
            )),
          )}
        </div>
        <h3 className="font-medium">Badges</h3>
        <div className="grid w-fit grid-cols-3 gap-2">
          {intents.flatMap((intent) =>
            badgeVariants.map((variant) => (
              <Badge
                key={`${intent}-${variant}`}
                variant={variant}
                intent={intent}
              >
                {intent}
              </Badge>
            )),
          )}
        </div>
        {toaster && <Toaster />}
      </section>
    </GroveProvider>
  );
};

interface ColorSchemesProps {
  colorSchemes: ColorScheme[];
}

/**
 * Renders one GroveProvider per color scheme next to each other.
 */
const ColorSchemes = ({ colorSchemes }: ColorSchemesProps) => (
  <div className="flex min-h-screen flex-col md:flex-row">
    {colorSchemes.map((colorScheme) => (
      <Panel
        key={colorScheme}
        colorScheme={colorScheme}
        toaster={colorSchemes.length === 1}
      />
    ))}
  </div>
);

const meta = {
  title: "Examples/Color Schemes",
  component: ColorSchemes,
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
} satisfies Meta<typeof ColorSchemes>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Two providers on one page, each with its own `root`.
 * Dialogs, sheets, popovers, menus and selects render into their panel and use its theme.
 */
export const SideBySide: Story = {
  args: {
    colorSchemes: ["light", "dark"],
  },
};

// The `globals` of a story fix its color scheme and disable the toolbar item.
export const Light: Story = {
  args: {
    colorSchemes: ["light"],
  },
  globals: {
    colorScheme: "light",
  },
};

export const Dark: Story = {
  args: {
    colorSchemes: ["dark"],
  },
  globals: {
    colorScheme: "dark",
  },
};

/**
 * Follows the color scheme of the browser or operating system.
 */
export const System: Story = {
  args: {
    colorSchemes: ["system"],
  },
  globals: {
    colorScheme: "system",
  },
};
