//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { vitest } from "vitest";
import { Slider } from ".";

describe("Slider", () => {
  it("names its thumb and changes by its step with the keyboard", () => {
    const onValueChange = vitest.fn();
    render(
      <>
        <span id="mood-label">Mood</span>
        <Slider
          aria-labelledby="mood-label"
          min={0}
          max={10}
          step={2}
          defaultValue={[4]}
          onValueChange={onValueChange}
        />
      </>,
    );
    const thumb = screen.getByRole("slider", { name: "Mood" });
    expect(thumb).toHaveAttribute("aria-valuemin", "0");
    expect(thumb).toHaveAttribute("aria-valuemax", "10");
    expect(thumb).toHaveAttribute("aria-valuenow", "4");

    fireEvent.keyDown(thumb, { key: "ArrowRight" });

    expect(onValueChange).toHaveBeenCalledWith([6]);
    expect(thumb).toHaveAttribute("aria-valuenow", "6");
  });

  it("renders one thumb per value for a range", () => {
    render(<Slider aria-label="Price" defaultValue={[20, 80]} />);
    expect(screen.getAllByRole("slider", { name: "Price" })).toHaveLength(2);
  });

  it("does not move while disabled", () => {
    const onValueChange = vitest.fn();
    render(
      <Slider
        aria-label="Volume"
        defaultValue={[40]}
        disabled
        onValueChange={onValueChange}
      />,
    );
    fireEvent.keyDown(screen.getByRole("slider", { name: "Volume" }), {
      key: "ArrowRight",
    });
    expect(onValueChange).not.toHaveBeenCalled();
  });
});
