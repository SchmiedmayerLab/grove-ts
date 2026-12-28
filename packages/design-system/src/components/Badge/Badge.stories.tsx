//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { StatusDot, type StatusDotProps } from "../StatusDot";
import { Badge, type BadgeProps } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  args: {
    children: "Lorem",
  },
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Solid: Story = { args: { variant: "solid" } };
export const Subtle: Story = { args: { variant: "subtle" } };
export const Outline: Story = { args: { variant: "outline" } };

const variants = ["solid", "subtle", "outline"] as const;
const intents = [
  "neutral",
  "brand",
  "success",
  "warning",
  "danger",
  "info",
] as const;

/**
 * Every style works with every intent.
 */
export const StylesAndIntents: Story = {
  render: (args) => (
    <div className="grid w-fit grid-cols-3 gap-3">
      {intents.flatMap((intent) =>
        variants.map((variant) => (
          <Badge
            key={`${variant}-${intent}`}
            {...args}
            variant={variant}
            intent={intent}
          >
            {intent}
          </Badge>
        )),
      )}
    </div>
  ),
};

export const Sm: Story = { args: { size: "sm" } };
export const Lg: Story = { args: { size: "lg" } };

type StoryWithStatusDot = StoryObj<
  BadgeProps & {
    statusDotIntent: StatusDotProps["intent"];
    statusDotAppearance: StatusDotProps["appearance"];
    statusDotSize: StatusDotProps["size"];
  }
>;

export const WithStatusDot: StoryWithStatusDot = {
  args: {
    variant: "outline",
    children: "Published",
    statusDotIntent: "success",
    statusDotAppearance: "glow",
    statusDotSize: "sm",
  },
  argTypes: {
    statusDotIntent: {
      control: { type: "select" },
      options: ["neutral", "brand", "success", "warning", "danger", "info"],
    },
    statusDotAppearance: {
      control: { type: "select" },
      options: ["solid", "glow"],
    },
    statusDotSize: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
  },
  render: ({
    statusDotSize,
    statusDotIntent,
    statusDotAppearance,
    children,
    ...args
  }) => (
    <Badge {...args}>
      <StatusDot
        intent={statusDotIntent}
        appearance={statusDotAppearance}
        size={statusDotSize}
      />
      <span>{children}</span>
    </Badge>
  ),
};
