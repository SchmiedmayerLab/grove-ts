//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import {
  DropdownMenuDeleteItem,
  DropdownMenuEditItem,
} from "../../DropdownMenu";
import { RowDropdownMenu } from "./RowDropdownMenu";

const meta: Meta<typeof RowDropdownMenu> = {
  title: "Components/DataTable/RowDropdownMenu",
  component: RowDropdownMenu,
};

export default meta;

type Story = StoryObj<typeof RowDropdownMenu>;

export const Default: Story = {
  args: {
    itemName: "Sleep study",
    children: (
      <>
        <DropdownMenuEditItem />
        <DropdownMenuDeleteItem />
      </>
    ),
  },
};
