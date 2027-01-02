//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPRoot,
  InputOTPSeparator,
  InputOTPSlot,
} from "./InputOTP";

const meta: Meta<typeof InputOTP> = {
  title: "Components/InputOTP",
  component: InputOTP,
};

export default meta;

type Story = StoryObj<typeof InputOTP>;

export const Default: Story = { args: { maxLength: 6 } };

export const Custom = () => (
  <InputOTPRoot maxLength={4}>
    <InputOTPGroup>
      <InputOTPSlot index={0} />
      <InputOTPSlot index={1} />
    </InputOTPGroup>
    <InputOTPSeparator />
    <InputOTPGroup>
      <InputOTPSlot index={2} />
      <InputOTPSlot index={3} />
    </InputOTPGroup>
  </InputOTPRoot>
);

/**
 * With `aria-invalid`, which lands on the hidden input, every slot has a danger border and the active slot a danger ring.
 */
export const Invalid: Story = { args: { maxLength: 6, "aria-invalid": true } };
