//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip, tooltipVariants } from "./Tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  args: {
    children: <button type="button">Trigger</button>,
    tooltip: "Tooltip",
  },
  argTypes: {
    variant: {
      options: Object.keys(tooltipVariants.variant),
      control: "select",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: {
    tooltip: (
      <span>
        Tooltip <b>text</b>
      </span>
    ),
  },
};

export const Inverted: Story = {
  args: {
    variant: "inverted",
    tooltip: (
      <span>
        Inverted tooltip <b>text</b>
      </span>
    ),
  },
};

export const Bottom: Story = {
  args: {
    side: "bottom",
  },
};

export const Offset: Story = {
  args: {
    sideOffset: 20,
  },
};

export const Delayed: Story = {
  args: {
    delayDuration: 500,
  },
};

/**
 * Long content wraps at a maximum width of 20rem.
 * Pass a `max-w-*` class to change it.
 */
export const LongContent: Story = {
  args: {
    open: true,
    tooltip:
      "Permanent invitation codes are kept after the first enrollment, so one code can enroll several participants of the same study site.",
  },
};

/**
 * The content renders in a portal, so a container with a transform and hidden overflow, like a row of a virtualized list, does not cut the tooltip off.
 */
export const InsideClippingContainer: Story = {
  args: {
    open: true,
    side: "top",
    tooltip: "Not clipped by the card",
  },
  render: (args) => (
    <div className="mt-16 h-12 w-48 transform-gpu overflow-hidden rounded-md border p-2">
      <Tooltip {...args} />
    </div>
  ),
};

/**
 * Tooltips under one `GroveProvider` share their delay.
 * After one tooltip has opened, the neighbouring ones open at once.
 */
export const SharedDelay: Story = {
  render: () => (
    <div className="flex gap-2">
      {["Bold", "Italic", "Underline"].map((label) => (
        <Tooltip key={label} tooltip={label} delayDuration={500}>
          <button type="button">{label}</button>
        </Tooltip>
      ))}
    </div>
  ),
};
