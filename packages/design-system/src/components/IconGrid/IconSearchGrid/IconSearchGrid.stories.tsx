//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import { useState } from "react";
import {
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
} from "@/components/Popover";
import { IconSearchGrid } from "./IconSearchGrid";

const meta: Meta<typeof IconSearchGrid> = {
  title: "Components/IconGrid/IconSearchGrid",
  component: IconSearchGrid,
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof IconSearchGrid>;

export const Default: Story = {};
export const WithPopover: Story = {
  decorators: [
    (Story) => {
      const [value, setValue] = useState<IconName>("apple");
      return (
        <div className="flex size-full items-center justify-center">
          <PopoverRoot>
            <PopoverTrigger className="hover:bg-neutral-subtle rounded-md p-2 transition">
              <DynamicIcon name={value} className="size-6" />
            </PopoverTrigger>
            <PopoverContent className="w-96">
              <Story args={{ onValueChange: setValue }} />
            </PopoverContent>
          </PopoverRoot>
        </div>
      );
    },
  ],
};
