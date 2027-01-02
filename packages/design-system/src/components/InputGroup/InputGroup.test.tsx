//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { Search, X } from "lucide-react";
import { createPortal } from "react-dom";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from ".";

describe("InputGroup", () => {
  it("focuses the input when an addon is clicked", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <InputGroup>
        <InputGroupInput aria-label="Heart rate" />
        <InputGroupAddon align="inline-end" onClick={onClick}>
          <InputGroupText>bpm</InputGroupText>
        </InputGroupAddon>
      </InputGroup>,
    );

    await user.click(screen.getByText("bpm"));

    expect(screen.getByRole("textbox", { name: "Heart rate" })).toHaveFocus();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("keeps focus on a button inside an addon", async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    render(
      <InputGroup>
        <InputGroupInput aria-label="Search" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear search"
            onClick={onClear}
          >
            <X />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    );

    const button = screen.getByRole("button", { name: "Clear search" });
    await user.click(button);

    expect(button).toHaveFocus();
    expect(onClear).toHaveBeenCalledOnce();
  });

  it("does not focus the input when the addon click handler prevents it", async () => {
    const user = userEvent.setup();
    render(
      <InputGroup>
        <InputGroupAddon
          onClick={(event) => {
            event.preventDefault();
          }}
        >
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Website" />
      </InputGroup>,
    );

    await user.click(screen.getByText("https://"));

    expect(screen.getByRole("textbox", { name: "Website" })).not.toHaveFocus();
  });

  it("moves focus with Tab from the input to the button, and never to an addon", async () => {
    const user = userEvent.setup();
    render(
      <InputGroup>
        <InputGroupAddon>
          <Search aria-hidden />
        </InputGroupAddon>
        <InputGroupInput aria-label="Password" type="password" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton aria-label="Show password">Show</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    );

    await user.tab();
    expect(screen.getByLabelText("Password")).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("button", { name: "Show password" })).toHaveFocus();

    await user.tab();
    expect(document.body).toHaveFocus();
  });

  it("keeps focus in a portal opened from an addon", async () => {
    const user = userEvent.setup();
    render(
      <InputGroup>
        <InputGroupInput aria-label="Dose" />
        <InputGroupAddon align="inline-end">
          {createPortal(<input aria-label="Custom unit" />, document.body)}
        </InputGroupAddon>
      </InputGroup>,
    );

    const unit = screen.getByRole("textbox", { name: "Custom unit" });
    await user.click(unit);

    expect(unit).toHaveFocus();
  });
});
