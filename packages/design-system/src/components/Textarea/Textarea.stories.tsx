//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./Textarea";

const meta: Meta<typeof Textarea> = {
  title: "Components/Textarea",
  component: Textarea,
};

export default meta;

type Story = StoryObj<typeof Textarea>;

export const Empty: Story = { args: { value: "" } };
export const Placeholder: Story = {
  args: { placeholder: "example@example.com" },
};
export const Value: Story = {
  args: { value: "John Doe" },
};

/**
 * With `aria-invalid`, which `Field` sets after a failed validation, the control has a danger border and focus ring.
 */
export const Invalid: Story = {
  args: { "aria-invalid": true, value: "Too short" },
};
