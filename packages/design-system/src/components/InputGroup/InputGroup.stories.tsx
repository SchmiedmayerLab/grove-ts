//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Copy, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "./InputGroup";

const meta: Meta<typeof InputGroup> = {
  title: "Components/InputGroup",
  component: InputGroup,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof InputGroup>;

export const Icon: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <Search aria-hidden />
      </InputGroupAddon>
      <InputGroupInput
        aria-label="Search participants"
        placeholder="Search participants..."
      />
    </InputGroup>
  ),
};

/**
 * Units and prefixes are text addons.
 * Clicking them focuses the input.
 */
export const Text: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <InputGroup>
        <InputGroupInput
          aria-label="Dose"
          inputMode="decimal"
          defaultValue="40"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>mg</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Study website" placeholder="example.org" />
      </InputGroup>
    </div>
  ),
};

const ClearableSearch = () => {
  const [value, setValue] = useState("Jane Doe");
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <InputGroup>
      <InputGroupAddon>
        <Search aria-hidden />
      </InputGroupAddon>
      <InputGroupInput
        ref={inputRef}
        aria-label="Search participants"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      {value && (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear search"
            onClick={() => {
              setValue("");
              // The button disappears, so focus would otherwise fall back to the page.
              inputRef.current?.focus();
            }}
          >
            <X />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
};

/**
 * Buttons inside an addon are reachable with Tab after the input and keep their own focus ring.
 * Clearing moves focus back to the input, because the button disappears.
 */
export const Button: Story = {
  render: () => <ClearableSearch />,
};

export const ButtonSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["xs", "sm", "icon-xs", "icon-sm"] as const).map((size) => (
        <InputGroup key={size}>
          <InputGroupInput
            aria-label={`Invitation code, ${size} button`}
            defaultValue="GROVE-1234"
            readOnly
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              size={size}
              aria-label={`Copy code, ${size} button`}
            >
              {size.startsWith("icon") ? <Copy /> : "Copy"}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      ))}
    </div>
  ),
};

/**
 * With `aria-invalid` on the input, which `Field` sets after a failed validation, the group has a danger border and focus ring.
 */
export const Invalid: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput
        aria-label="Heart rate"
        aria-invalid
        defaultValue="400"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupText>bpm</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <InputGroup>
      <InputGroupAddon>
        <Search aria-hidden />
      </InputGroupAddon>
      <InputGroupInput
        aria-label="Search participants"
        placeholder="Search participants..."
        disabled
      />
    </InputGroup>
  ),
};
