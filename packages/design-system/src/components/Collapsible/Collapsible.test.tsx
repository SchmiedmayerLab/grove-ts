//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  CollapsibleRoot,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./Collapsible";

describe("Collapsible", () => {
  it("renders collapsible content correctly", () => {
    render(
      <CollapsibleRoot>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>Test Content</CollapsibleContent>
      </CollapsibleRoot>,
    );

    expect(screen.getByText("Toggle")).toBeInTheDocument();
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });

  it("toggles content visibility when trigger is clicked", () => {
    render(
      <CollapsibleRoot>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>Test Content</CollapsibleContent>
      </CollapsibleRoot>,
    );

    const trigger = screen.getByText("Toggle");
    expect(trigger).toHaveAttribute("data-state", "closed");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("data-state", "open");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("data-state", "closed");
  });

  it("hides closed content and keeps its state", async () => {
    const user = userEvent.setup();
    render(
      <CollapsibleRoot>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>
          <input aria-label="Note" />
        </CollapsibleContent>
      </CollapsibleRoot>,
    );

    expect(screen.queryByRole("textbox", { name: "Note" })).toBeNull();

    const trigger = screen.getByRole("button", { name: "Toggle" });
    await user.click(trigger);
    await user.type(
      screen.getByRole("textbox", { name: "Note" }),
      "Take with food",
    );
    await user.click(trigger);
    expect(screen.queryByRole("textbox", { name: "Note" })).toBeNull();

    await user.click(trigger);
    expect(screen.getByRole("textbox", { name: "Note" })).toHaveValue(
      "Take with food",
    );
  });

  it("opens when the page search finds closed content", () => {
    render(
      <CollapsibleRoot>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>Answer</CollapsibleContent>
      </CollapsibleRoot>,
    );
    expect(screen.getByText("Answer")).toHaveAttribute("hidden", "until-found");

    fireEvent(
      screen.getByText("Answer"),
      new Event("beforematch", { bubbles: true }),
    );

    expect(screen.getByText("Answer")).toBeVisible();
    expect(screen.getByRole("button", { name: "Toggle" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  });
});
