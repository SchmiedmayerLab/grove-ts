//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Code,
  Eye,
  PencilLine,
} from "lucide-react";
import { useState } from "react";
import { fn } from "storybook/test";
import { buttonVariants } from "../Button";
import { ToggleGroup, ToggleGroupItem } from "./ToggleGroup";

const meta: Meta<typeof ToggleGroup> = {
  title: "Components/ToggleGroup",
  component: ToggleGroup,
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
    spacing: { control: { type: "number", min: 0, max: 4 } },
    orientation: {
      options: ["horizontal", "vertical"],
      control: { type: "inline-radio" },
    },
  },
  args: {
    type: "single",
    "aria-label": "Visit status",
    defaultValue: "scheduled",
    onValueChange: fn(),
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="scheduled">Scheduled</ToggleGroupItem>
      <ToggleGroupItem value="completed">Completed</ToggleGroupItem>
      <ToggleGroupItem value="missed">Missed</ToggleGroupItem>
    </ToggleGroup>
  ),
};

export default meta;

type Story = StoryObj<typeof ToggleGroup>;

/**
 * `type="single"`: one item is on at a time, announced as a radio group.
 * Tab enters on the item that is on, and arrow keys move between the items.
 */
export const Default: Story = {};

export const Outline: Story = { args: { variant: "outline" } };

/**
 * `spacing={0}` joins the items into one segmented control.
 */
export const Joined: Story = { args: { variant: "outline", spacing: 0 } };

export const Brand: Story = {
  args: { variant: "outline", spacing: 0, intent: "brand" },
};

export const Vertical: Story = {
  args: { variant: "outline", spacing: 0, orientation: "vertical" },
};

/**
 * `type="multiple"`: any items can be on, announced as a toolbar of toggle buttons.
 */
export const Multiple: Story = {
  args: {
    type: "multiple",
    "aria-label": "Filters",
    variant: "outline",
    defaultValue: ["active", "paused"],
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="active">Active</ToggleGroupItem>
      <ToggleGroupItem value="paused">Paused</ToggleGroupItem>
      <ToggleGroupItem value="closed">Closed</ToggleGroupItem>
    </ToggleGroup>
  ),
};

/**
 * A line separates neighbors that are both on.
 */
export const MultipleJoined: Story = {
  ...Multiple,
  args: { ...Multiple.args, spacing: 0 },
};

/**
 * Items that hold only an icon need an `aria-label`, and a square size through `className`.
 */
export const IconOnly: Story = {
  args: {
    "aria-label": "Text alignment",
    variant: "outline",
    spacing: 0,
    defaultValue: "left",
  },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem
        value="left"
        aria-label="Align left"
        className="size-10 p-0"
      >
        <AlignLeft className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem
        value="center"
        aria-label="Align center"
        className="size-10 p-0"
      >
        <AlignCenter className="size-4" />
      </ToggleGroupItem>
      <ToggleGroupItem
        value="right"
        aria-label="Align right"
        className="size-10 p-0"
      >
        <AlignRight className="size-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const DisabledItem: Story = {
  args: { variant: "outline" },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="scheduled">Scheduled</ToggleGroupItem>
      <ToggleGroupItem value="completed" disabled>
        Completed
      </ToggleGroupItem>
      <ToggleGroupItem value="missed">Missed</ToggleGroupItem>
    </ToggleGroup>
  ),
};

export const Sizes: Story = {
  args: { variant: "outline", spacing: 0 },
  render: (args) => (
    <div className="flex flex-col items-start gap-3">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <ToggleGroup key={size} {...args} size={size}>
          <ToggleGroupItem value="scheduled">Scheduled</ToggleGroupItem>
          <ToggleGroupItem value="completed">Completed</ToggleGroupItem>
          <ToggleGroupItem value="missed">Missed</ToggleGroupItem>
        </ToggleGroup>
      ))}
    </div>
  ),
};

const views = [
  { value: "preview", label: "Preview", Icon: Eye },
  { value: "editor", label: "Visual editor", Icon: PencilLine },
  { value: "markdown", label: "Markdown", Icon: Code },
];

const ViewSwitchExample = () => {
  const [view, setView] = useState("preview");
  return (
    <div className="flex flex-col items-start gap-3">
      <ToggleGroup
        type="single"
        aria-label="Consent document view"
        size="sm"
        spacing={1}
        className="bg-raised rounded-lg border p-1"
        value={view}
        onValueChange={(next) => {
          if (next) setView(next);
        }}
      >
        {views.map(({ value, label, Icon }) => (
          <ToggleGroupItem key={value} value={value}>
            <Icon className="size-4" />
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className="text-sm">Showing the {view} view.</p>
    </div>
  );
};

/**
 * A view switch that always keeps one view selected.
 * The change handler ignores the empty value that a click on the selected item reports.
 */
export const ViewSwitch: Story = { render: () => <ViewSwitchExample /> };
