//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { X } from "lucide-react";
import { fn } from "storybook/test";
import { Button, buttonVariants } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: {
      options: Object.keys(buttonVariants.variant),
      control: { type: "select" },
    },
    intent: {
      options: Object.keys(buttonVariants.intent),
      control: { type: "select" },
    },
    size: {
      options: Object.keys(buttonVariants.size),
      control: { type: "select" },
    },
  },
  args: { onClick: fn(), children: "Button" },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Solid: Story = { args: { variant: "solid" } };
export const Subtle: Story = { args: { variant: "subtle" } };
export const Outline: Story = { args: { variant: "outline" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Link: Story = { args: { variant: "link" } };
export const Danger: Story = { args: { intent: "danger" } };

const variants = ["solid", "subtle", "outline", "ghost", "link"] as const;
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
    <div className="grid grid-cols-5 items-center gap-3">
      {intents.flatMap((intent) =>
        variants.map((variant) => (
          <Button
            key={`${variant}-${intent}`}
            {...args}
            variant={variant}
            intent={intent}
          >
            {variant} {intent}
          </Button>
        )),
      )}
    </div>
  ),
};

export const Xs: Story = { args: { size: "xs" } };
export const Sm: Story = { args: { size: "sm" } };
export const Lg: Story = { args: { size: "lg" } };
export const Round: Story = {
  args: { size: "round", children: "x", className: "size-6" },
};

/**
 * Renders button styles over link element.
 */
export const AsChild: Story = {
  args: { asChild: true, children: <a href="#">Link</a> },
};

export const IsPending: Story = { args: { isPending: true } };

export const IconOnly: Story = { args: { children: <X /> } };
export const IconRight: Story = {
  args: {
    children: (
      <>
        Close
        <X />
      </>
    ),
  },
};
