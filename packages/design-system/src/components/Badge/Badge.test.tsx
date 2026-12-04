//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { Badge } from ".";

describe("Badge", () => {
  it("renders badge element", () => {
    render(<Badge>Lorem</Badge>);

    const element = screen.getByText("Lorem");

    expect(element).toBeInTheDocument();
  });

  it("renders a static label by default", () => {
    render(<Badge>Enrolled</Badge>);

    const badge = screen.getByText("Enrolled");
    expect(badge.tagName).toBe("DIV");
    expect(badge).not.toHaveAttribute("data-interactive");
  });

  it("is interactive with a click handler", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Badge onClick={onClick}>Remove</Badge>);

    const badge = screen.getByText("Remove");
    expect(badge).toHaveAttribute("data-interactive", "true");
    await user.click(badge);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("lets the interactive prop override the default", () => {
    render(
      <>
        <Badge interactive={false} onClick={vi.fn()}>
          Tracked
        </Badge>
        <Badge interactive>Draggable</Badge>
      </>,
    );

    expect(screen.getByText("Tracked")).toHaveAttribute(
      "data-interactive",
      "false",
    );
    expect(screen.getByText("Draggable")).toHaveAttribute(
      "data-interactive",
      "true",
    );
  });

  it("renders links and buttons with asChild and leaves matching them to CSS", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <>
        <Badge variant="outline" asChild>
          <a href="/studies">Studies</a>
        </Badge>
        <Badge asChild>
          <button type="button" onClick={onClick}>
            Clear
          </button>
        </Badge>
      </>,
    );

    const link = screen.getByRole("link", { name: "Studies" });
    expect(link).toHaveAttribute("data-slot", "badge");
    expect(link).not.toHaveAttribute("data-interactive");

    const button = screen.getByRole("button", { name: "Clear" });
    expect(button).not.toHaveAttribute("data-interactive");
    await user.tab();
    await user.tab();
    expect(button).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledOnce();
  });
});
