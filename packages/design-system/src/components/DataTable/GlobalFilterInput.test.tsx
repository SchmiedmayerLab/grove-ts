//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { GlobalFilterInput } from "./GlobalFilterInput";

describe("GlobalFilterInput", () => {
  it("names the search after the entity", () => {
    render(<GlobalFilterInput entityName="participants" />);

    const input = screen.getByRole("textbox", {
      name: "Search participants...",
    });
    expect(input).toHaveAttribute("placeholder", "Search participants...");
    expect(input).toHaveValue("");
  });

  it("falls back to a generic name", () => {
    render(<GlobalFilterInput />);

    expect(
      screen.getByRole("textbox", { name: "Search..." }),
    ).toBeInTheDocument();
  });

  it("focuses the search when its icon is clicked", async () => {
    const user = userEvent.setup();
    const { container } = render(<GlobalFilterInput />);

    await user.click(container.querySelector("svg") as Element);

    expect(screen.getByRole("textbox")).toHaveFocus();
  });

  it("passes input props to the input", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<GlobalFilterInput onChange={onChange} />);

    await user.type(screen.getByRole("textbox"), "ab");

    expect(onChange).toHaveBeenCalledTimes(2);
  });
});
