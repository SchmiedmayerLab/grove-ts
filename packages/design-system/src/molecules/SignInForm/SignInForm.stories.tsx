//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import { SignInForm } from "./SignInForm";

const meta: Meta<typeof SignInForm> = {
  title: "Molecules/SignInForm",
  component: SignInForm,
  decorators: [
    (Story) => (
      <div className="w-sm">
        <Story />
      </div>
    ),
  ],
  args: {
    onEmailPasswordSubmit: fn(() => Promise.resolve()),
    providers: [
      { name: "Google", signIn: fn(() => Promise.resolve()) },
      { name: "Apple", signIn: fn(() => Promise.resolve()) },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof SignInForm>;

/**
 * Default sign in form with SSO providers and email/password.
 */
export const Default: Story = {};

/**
 * Sign in form with only SSO providers, no email/password form.
 */
export const SsoOnly: Story = {
  args: {
    onEmailPasswordSubmit: undefined,
  },
};

/**
 * Sign in form with only email/password, no SSO providers.
 */
export const EmailPasswordOnly: Story = {
  args: {
    providers: [],
  },
};

/**
 * Sign in form with large buttons.
 */
export const LargeButtons: Story = {
  args: {
    buttonSize: "lg",
  },
};

/**
 * Submit any email and password to see the error for wrong credentials.
 */
export const InvalidCredentials: Story = {
  args: {
    onEmailPasswordSubmit: () => Promise.reject(new Error("Wrong password")),
    mapError: () => ({ type: "invalidCredentials" }),
  },
};
