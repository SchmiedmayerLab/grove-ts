//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { vitest } from "vitest";
import { Field } from "@/forms/Field";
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

  it("groups the thumbs of a range and names each one", () => {
    const { rerender } = render(
      <Slider aria-label="Price" defaultValue={[20, 80]} />,
    );
    expect(screen.getByRole("group", { name: "Price" })).toBeInTheDocument();
    expect(screen.getByRole("slider", { name: "Minimum" })).toHaveAttribute(
      "aria-valuenow",
      "20",
    );
    expect(screen.getByRole("slider", { name: "Maximum" })).toHaveAttribute(
      "aria-valuenow",
      "80",
    );

    rerender(
      <Slider
        aria-label="Price"
        defaultValue={[20, 80]}
        thumbLabels={["Lowest price", "Highest price"]}
      />,
    );
    expect(
      screen.getAllByRole("slider").map((thumb) => thumb.ariaLabel),
    ).toEqual(["Lowest price", "Highest price"]);

    rerender(<Slider value={[20]} thumbLabels={["Lowest price"]} />);
    expect(
      screen.getByRole("slider", { name: "Lowest price" }),
    ).toBeInTheDocument();
  });

  it("takes its name and description from a Field", () => {
    const Form = () => {
      const form = useForm({ defaultValues: { mood: 4 } });
      return (
        <Field
          control={form.control}
          name="mood"
          label="Mood"
          description="How you feel today"
          render={({ field }) => (
            <Slider
              aria-labelledby={field["aria-labelledby"]}
              aria-describedby={field["aria-describedby"]}
              max={10}
              value={[field.value]}
              onValueChange={([next]) => field.onChange(next)}
            />
          )}
        />
      );
    };
    render(<Form />);
    const thumb = screen.getByRole("slider", { name: "Mood" });
    expect(thumb).toHaveAccessibleDescription("How you feel today");

    fireEvent.keyDown(thumb, { key: "ArrowRight" });

    expect(thumb).toHaveAttribute("aria-valuenow", "5");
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
