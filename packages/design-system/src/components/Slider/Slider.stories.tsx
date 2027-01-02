//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Slider } from "./Slider";

const meta: Meta<typeof Slider> = {
  title: "Components/Slider",
  component: Slider,
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Slider>;

export const Default: Story = {
  args: { "aria-label": "Volume", defaultValue: [40] },
};
export const Range: Story = {
  args: { "aria-label": "Price", defaultValue: [20, 80] },
};
export const Steps: Story = {
  args: { "aria-label": "Mood", min: 0, max: 10, step: 1, defaultValue: [5] },
};
export const Disabled: Story = {
  args: { "aria-label": "Volume", defaultValue: [40], disabled: true },
};

export const Brand: Story = {
  args: { intent: "brand", defaultValue: [40], "aria-label": "Slider" },
};
