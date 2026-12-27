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

  describe.each([false, true])("in forced colors, disabled %s", (disabled) => {
    const renderMark = (checked: boolean | "indeterminate") => {
      render(
        <Checkbox checked={checked} disabled={disabled} aria-label="Agree" />,
      );
      return screen
        .getByRole("checkbox", { name: "Agree" })
        .querySelector("[data-slot=checkbox-indicator]");
    };

    it.each([true, "indeterminate"] as const)(
      "keeps the mark visible when checked is %s",
      (checked) => {
        expect(renderMark(checked)).toHaveClass(
          "forced-colors:bg-[Highlight]",
          "forced-colors:forced-color-adjust-none",
        );
      },
    );

    it("has no mark when unchecked", () => {
      expect(renderMark(false)).toBeNull();
    });
  });
});
