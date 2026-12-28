//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { fn } from "storybook/test";
import { SideLabel } from "@/components/SideLabel";
import { Switch } from "./Switch";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  args: {
    onCheckedChange: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof Switch>;

export const Unchecked: Story = { args: { checked: false } };

export const Checked: Story = { args: { checked: true } };

export const Functional = () => {
  const [checked, setChecked] = useState(false);
  return <Switch checked={checked} onCheckedChange={setChecked} />;
};

export const Labeled = () => (
  <SideLabel label="Show unread only">
    <Switch checked />
  </SideLabel>
);

export const Brand: Story = {
  args: { intent: "brand", defaultChecked: true, "aria-label": "Switch" },
};

/**
 * With `aria-invalid`, which `Field` sets after a failed validation, the control has a danger border and focus ring.
 */
export const Invalid: Story = {
  args: { checked: false, "aria-invalid": true },
};

/**
 * The control accepts clicks in a 24 pixel area around its visible box (WCAG 2.5.8), shaded here for illustration.
 */
export const HitArea: Story = {
  args: {
    checked: false,
    className: "after:bg-neutral-solid/20",
    "aria-label": "Switch",
  },
};
