//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { vitest } from "vitest";
import { Checkbox } from ".";

describe("Checkbox", () => {
  it("renders functional Checkbox element", () => {
    const onCheckedChange = vitest.fn();

    render(
      <Checkbox
        checked={true}
        onCheckedChange={onCheckedChange}
        aria-label="Checkbox"
      />,
    );

    const checkbox = screen.getByLabelText("Checkbox");
    fireEvent.click(checkbox);

    expect(onCheckedChange).toHaveBeenCalledWith(false);
  });

  it("draws the mark from its state, without an indicator element", () => {
    render(<Checkbox aria-label="Agree" />);
    const box = screen.getByRole("checkbox", { name: "Agree" });
    expect(box).toBeEmptyDOMElement();
    expect(box).toHaveClass("data-[state=checked]:after:bg-primary");
    expect(box).toHaveClass(
      "forced-colors:data-[state=checked]:after:bg-[Highlight]",
    );

    fireEvent.click(box);

    expect(box).toHaveAttribute("data-state", "checked");
  });
});
