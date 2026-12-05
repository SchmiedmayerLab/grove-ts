//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { X } from "lucide-react";
import { type SubmitEvent, useState } from "react";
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

/**
 * A pending button keeps its name and its focus, reports `aria-busy`, and ignores activation.
 * Submit the form with the button or with Enter in the input, then try again while it is pending.
 */
export const PendingSubmit = () => {
  const [isPending, setIsPending] = useState(false);
  const [submitCount, setSubmitCount] = useState(0);

  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    setSubmitCount((count) => count + 1);
    setIsPending(true);
    setTimeout(() => setIsPending(false), 3000);
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col items-start gap-3">
      <input
        aria-label="Study name"
        defaultValue="Pilot study"
        className="border-neutral-border bg-raised focus-ring rounded-md border px-3 py-2 text-sm"
      />
      <Button type="submit" isPending={isPending}>
        Create study
      </Button>
      <p className="text-foreground-muted text-sm" role="status">
        Submitted {submitCount} {submitCount === 1 ? "time" : "times"}
      </p>
    </form>
  );
};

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
