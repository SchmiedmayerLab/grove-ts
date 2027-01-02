//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Empty: Story = { args: { value: "" } };
export const Placeholder: Story = {
  args: { placeholder: "example@example.com" },
};
export const Value: Story = {
  args: { value: "John Doe" },
};
export const Disabled: Story = {
  args: { disabled: true, value: "Disabled input" },
};

/**
 * With `aria-invalid`, which `Field` sets after a failed validation, the control has a danger border and focus ring.
 */
export const Invalid: Story = {
  args: { "aria-invalid": true, value: "not-an-email" },
};
