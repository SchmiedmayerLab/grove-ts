//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Archive, Pin } from "lucide-react";
import { fn } from "storybook/test";
import { buttonVariants } from "../Button";
import { Toggle } from "./Toggle";

const meta: Meta<typeof Toggle> = {
  title: "Components/Toggle",
  component: Toggle,
  argTypes: {
    variant: {
      options: ["ghost", "outline"],
      control: { type: "select" },
    },
    intent: {
      options: ["neutral", "brand"],
      control: { type: "select" },
    },
    size: {
      options: Object.keys(buttonVariants.size),
      control: { type: "select" },
    },
  },
  args: { onPressedChange: fn(), children: "Show archived" },
};

export default meta;

type Story = StoryObj<typeof Toggle>;

export const Default: Story = {};
export const Pressed: Story = { args: { defaultPressed: true } };
export const Brand: Story = { args: { intent: "brand", defaultPressed: true } };
export const Outline: Story = { args: { variant: "outline" } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledPressed: Story = {
  args: { disabled: true, defaultPressed: true },
};

export const WithIcon: Story = {
  args: {
    variant: "outline",
    children: (
      <>
        <Archive className="size-4" />
        Show archived
      </>
    ),
  },
};

/**
 * A toggle that holds only an icon needs an `aria-label`, and a square size through `className`.
 */
export const IconOnly: Story = {
  args: {
    variant: "outline",
    "aria-label": "Pin study",
    className: "size-10 p-0",
    children: <Pin className="size-4" />,
  },
};

/**
 * The sizes of `Button`.
 */
export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Toggle {...args} size="xs" />
      <Toggle {...args} size="sm" />
      <Toggle {...args} size="default" />
      <Toggle {...args} size="lg" />
    </div>
  ),
  args: { variant: "outline" },
};
