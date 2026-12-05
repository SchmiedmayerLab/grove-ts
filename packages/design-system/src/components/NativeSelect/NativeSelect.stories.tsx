//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { NativeSelect } from "./NativeSelect";

const meta: Meta<typeof NativeSelect> = {
  title: "Components/NativeSelect",
  component: NativeSelect,
};

export default meta;

type Story = StoryObj<typeof NativeSelect>;

const options = (
  <>
    <option value="">None</option>
    <optgroup label="Fruits">
      <option value="apple">Apple</option>
      <option value="banana">Banana</option>
    </optgroup>
  </>
);

export const Default: Story = { args: { children: options } };
export const Multiple: Story = { args: { children: options, multiple: true } };
export const Disabled: Story = { args: { children: options, disabled: true } };
export const Invalid: Story = {
  args: { children: options, "aria-invalid": true },
};
