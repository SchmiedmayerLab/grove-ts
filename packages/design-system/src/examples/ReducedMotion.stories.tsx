//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/components/Button";
import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger,
} from "@/components/Collapsible";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/Dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/Sheet";
import { Tooltip } from "@/components/Tooltip";

/**
 * Elements that move when they open or close, in one place to compare them with and without reduced motion.
 */
const ReducedMotion = () => (
  <div className="flex max-w-xl flex-col gap-6">
    <p className="text-foreground-muted text-sm">
      Turn on reduced motion in the system settings, or emulate
      prefers-reduced-motion in the browser&apos;s developer tools. Overlays
      then fade without sliding or zooming, the sheet fades instead of sliding
      in, and the collapsible content opens and closes at once.
    </p>
    <div className="flex flex-wrap gap-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Withdraw participant</DialogTitle>
            <DialogDescription>
              The dialog zooms in, or only fades with reduced motion.
            </DialogDescription>
          </DialogHeader>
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
              The sheet slides in, or fades with reduced motion.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <PopoverRoot>
        <PopoverTrigger asChild>
          <Button variant="outline">Popover</Button>
        </PopoverTrigger>
        <PopoverContent>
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
          <DropdownMenuItem>Open profile</DropdownMenuItem>
          <DropdownMenuItem>Export</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Tooltip tooltip="Tooltips fade in place with reduced motion">
        <Button variant="outline">Tooltip</Button>
      </Tooltip>
    </div>
    <CollapsibleRoot className="flex flex-col gap-2">
      <CollapsibleTrigger asChild>
        <Button variant="outline" className="self-start">
          Visit notes
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="rounded-md border p-4 text-sm">
          Participant reported mild fatigue after the second visit.
        </p>
      </CollapsibleContent>
    </CollapsibleRoot>
  </div>
);

const meta = {
  title: "Examples/Reduced Motion",
  component: ReducedMotion,
  parameters: {
    controls: { disable: true },
  },
} satisfies Meta<typeof ReducedMotion>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
