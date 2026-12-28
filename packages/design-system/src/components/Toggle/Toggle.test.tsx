//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { Toggle } from ".";

const getToggle = (name = "Show archived") =>
  screen.getByRole("button", { name });

describe("Toggle", () => {
  it("renders a button that reports its pressed state", () => {
    render(
      <>
        <Toggle>Show archived</Toggle>
        <Toggle defaultPressed>Show drafts</Toggle>
      </>,
    );

    expect(getToggle()).toHaveAttribute("aria-pressed", "false");
    expect(getToggle()).toHaveAttribute("type", "button");
    expect(getToggle("Show drafts")).toHaveAttribute("aria-pressed", "true");
    expect(getToggle("Show drafts")).toHaveAttribute("data-state", "on");
  });

  it("toggles on click and reports the new state", async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(<Toggle onPressedChange={onPressedChange}>Show archived</Toggle>);

    await user.click(getToggle());
    expect(getToggle()).toHaveAttribute("aria-pressed", "true");
    expect(onPressedChange).toHaveBeenLastCalledWith(true);

    await user.click(getToggle());
    expect(getToggle()).toHaveAttribute("aria-pressed", "false");
    expect(onPressedChange).toHaveBeenLastCalledWith(false);
  });

  it("is focused with Tab and toggled with Space and Enter", async () => {
    const user = userEvent.setup();
    render(<Toggle>Show archived</Toggle>);

    await user.tab();
    expect(getToggle()).toHaveFocus();

    await user.keyboard(" ");
    expect(getToggle()).toHaveAttribute("aria-pressed", "true");
    expect(getToggle()).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(getToggle()).toHaveAttribute("aria-pressed", "false");
    expect(getToggle()).toHaveFocus();
  });

  it("follows a controlled pressed state", async () => {
    const user = userEvent.setup();
    const Controlled = () => {
      const [isPressed, setIsPressed] = useState(false);
      return (
        <>
          <Toggle pressed={isPressed} onPressedChange={setIsPressed}>
            Show archived
          </Toggle>
          <button type="button" onClick={() => setIsPressed(false)}>
            Reset
          </button>
        </>
      );
    };
    render(<Controlled />);

    await user.click(getToggle());
    expect(getToggle()).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(getToggle()).toHaveAttribute("aria-pressed", "false");
  });

  it("is skipped by Tab and ignores clicks while disabled", async () => {
    const user = userEvent.setup();
    const onPressedChange = vi.fn();
    render(
      <>
        <Toggle disabled onPressedChange={onPressedChange}>
          Show archived
        </Toggle>
        <Toggle>Show drafts</Toggle>
      </>,
    );

    await user.tab();
    expect(getToggle("Show drafts")).toHaveFocus();

    await user.click(getToggle());
    expect(onPressedChange).not.toHaveBeenCalled();
    expect(getToggle()).toHaveAttribute("aria-pressed", "false");
  });
});
