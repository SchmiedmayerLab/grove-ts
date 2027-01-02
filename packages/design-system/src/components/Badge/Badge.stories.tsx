//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { action } from "storybook/actions";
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

/**
 * A badge is interactive when it is rendered as a link or a button with `asChild`, or when it has a click handler.
 * Interactive badges show a pointer cursor, hover and pressed feedback, and the keyboard focus ring in every variant.
 * Prefer a `button` or a link for actions, because a `div` with a click handler cannot be reached with the keyboard.
 */
export const Interactive: Story = {
  render: (args) => (
    <div className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 text-sm">
      <span>Button</span>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <Badge key={variant} {...args} variant={variant} asChild>
            <button type="button">{variant}</button>
          </Badge>
        ))}
      </div>
      <span>Link</span>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <Badge key={variant} {...args} variant={variant} asChild>
            <a href="#interactive">{variant}</a>
          </Badge>
        ))}
      </div>
      <span>Click handler</span>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <Badge
            key={variant}
            {...args}
            variant={variant}
            onClick={action("onClick")}
          >
            {variant}
          </Badge>
        ))}
      </div>
      <span>Disabled button</span>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <Badge key={variant} {...args} variant={variant} asChild>
            <button type="button" disabled>
              {variant}
            </button>
          </Badge>
        ))}
      </div>
    </div>
  ),
};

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
