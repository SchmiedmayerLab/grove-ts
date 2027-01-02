//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import type { ComponentProps } from "react";
import { useArgs } from "storybook/preview-api";
import { fn } from "storybook/test";
import { SideLabel } from "@/components/SideLabel";
import { Checkbox } from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: {
    checked: false,
    onCheckedChange: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof Checkbox>;

export const Default: Story = {
  render: function Render(args) {
    const [, updateArgs] = useArgs<ComponentProps<typeof Checkbox>>();
    return (
      <Checkbox
        {...args}
        onCheckedChange={(checked) => updateArgs({ checked })}
      />
    );
  },
};

export const Checked: Story = {
  ...Default,
  args: {
    checked: true,
  },
};

export const Indeterminate: Story = {
  ...Default,
  args: {
    checked: "indeterminate",
  },
};

export const Labeled = () => (
  <SideLabel label="Show unread only">
    <Checkbox />
  </SideLabel>
);

export const Brand: Story = {
  args: { intent: "brand", checked: true, "aria-label": "Checkbox" },
};

/**
 * With `aria-invalid`, which `Field` sets after a failed validation, the control has a danger border and focus ring.
 */
export const Invalid: Story = {
  ...Default,
  args: {
    "aria-invalid": true,
  },
};

/**
 * The control accepts clicks in a 24 pixel area around its visible box (WCAG 2.5.8), shaded here for illustration.
 */
export const HitArea: Story = {
  ...Default,
  args: { className: "after:bg-neutral-solid/20", "aria-label": "Checkbox" },
};
