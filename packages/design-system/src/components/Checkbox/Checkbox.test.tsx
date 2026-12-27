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

  it.each([true, "indeterminate"] as const)(
    "keeps the mark visible in forced colors when checked is %s",
    (checked) => {
      render(<Checkbox checked={checked} aria-label="Agree" />);
      const mark = screen
        .getByRole("checkbox", { name: "Agree" })
        .querySelector("[data-slot=checkbox-indicator]");
      expect(mark).toHaveClass(
        "forced-colors:bg-[Highlight]",
        "forced-colors:forced-color-adjust-none",
      );
    },
  );
});
