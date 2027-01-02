//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { StatusDot } from "./StatusDot";

const meta: Meta<typeof StatusDot> = {
  title: "Components/StatusDot",
  component: StatusDot,
};

export default meta;

type Story = StoryObj<typeof StatusDot>;

export const Neutral: Story = {
  args: {
    intent: "neutral",
  },
};

export const Brand: Story = {
  args: {
    intent: "brand",
  },
};

export const Success: Story = {
  args: {
    intent: "success",
  },
};

export const Warning: Story = {
  args: {
    intent: "warning",
  },
};

export const Danger: Story = {
  args: {
    intent: "danger",
  },
};

export const Info: Story = {
  args: {
    intent: "info",
  },
};

export const SmallSize: Story = {
  args: {
    size: "sm",
  },
};

export const MediumSize: Story = {
  args: {
    size: "md",
  },
};

export const LargeSize: Story = {
  args: {
    size: "lg",
  },
};

export const CustomColor: Story = {
  args: {
    intent: null,
    appearance: "glow",
    className: "bg-blue-500 [--glow-color:var(--color-blue-500)]",
    "aria-label": "In progress",
  },
};

export const WithGlow: Story = {
  args: {
    appearance: "glow",
    size: "lg",
    intent: "success",
  },
};
