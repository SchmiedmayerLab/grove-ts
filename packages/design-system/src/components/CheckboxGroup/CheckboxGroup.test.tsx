//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { vitest } from "vitest";
import { CheckboxGroup } from "./CheckboxGroup";

describe("CheckboxGroup component", () => {
  const options = [
    { label: "Option 1", value: "option1" },
    { label: "Option 2", value: "option2" },
    { label: "Option 3", value: "option3" },
  ];

  it("renders all options with labels", () => {
    render(<CheckboxGroup options={options} />);

    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
    expect(screen.getByText("Option 3")).toBeInTheDocument();
    expect(screen.getAllByRole("checkbox")).toHaveLength(3);
  });

  it("respects the defaultValue prop", () => {
    render(<CheckboxGroup options={options} defaultValue={["option2"]} />);

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[0]).not.toBeChecked();
    expect(checkboxes[1]).toBeChecked();
    expect(checkboxes[2]).not.toBeChecked();
  });

  it("respects multiple defaultValues", () => {
    render(
      <CheckboxGroup options={options} defaultValue={["option1", "option3"]} />,
    );

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();
    expect(checkboxes[2]).toBeChecked();
  });

  it("respects the value prop (controlled component)", () => {
    render(<CheckboxGroup options={options} value={["option3"]} />);

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[0]).not.toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();
    expect(checkboxes[2]).toBeChecked();
  });

  it("calls onChange when a checkbox is selected", () => {
    const handleChange = vitest.fn();

    render(<CheckboxGroup options={options} onChange={handleChange} />);

    fireEvent.click(screen.getByRole("checkbox", { name: "Option 2" }));

    expect(handleChange).toHaveBeenCalledWith(["option2"]);
  });

  it("allows selecting multiple options", () => {
    const handleChange = vitest.fn();

    render(<CheckboxGroup options={options} onChange={handleChange} />);

    fireEvent.click(screen.getByRole("checkbox", { name: "Option 1" }));
    expect(handleChange).toHaveBeenCalledWith(["option1"]);

    // Reset mock to check next call clearly
    handleChange.mockReset();

    // Now select second checkbox while first is already selected
    fireEvent.click(screen.getByRole("checkbox", { name: "Option 2" }));
    expect(handleChange).toHaveBeenCalledWith(["option1", "option2"]);
  });

  it("allows deselecting options", () => {
    const handleChange = vitest.fn();

    render(
      <CheckboxGroup
        options={options}
        defaultValue={["option1", "option2"]}
        onChange={handleChange}
      />,
    );

    fireEvent.click(screen.getByRole("checkbox", { name: "Option 1" }));

    expect(handleChange).toHaveBeenCalledWith(["option2"]);
  });

  it("accepts numeric values", () => {
    const numericOptions = [
      { label: "Option 1", value: 1 },
      { label: "Option 2", value: 2 },
    ];

    const handleChange = vitest.fn();

    render(
      <CheckboxGroup
        options={numericOptions}
        value={[1]}
        onChange={handleChange}
      />,
    );

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[0]).toBeChecked();

    fireEvent.click(screen.getByRole("checkbox", { name: "Option 2" }));
    expect(handleChange).toHaveBeenCalledWith([1, 2]);
  });

  it("applies custom className to the root element", () => {
    render(<CheckboxGroup options={options} className="test-class" />);

    const root = screen
      .getByRole("checkbox", { name: "Option 1" })
      .closest("div[role='group']");
    expect(root).toHaveClass("test-class");
  });

  it("works with ReactNode labels", () => {
    const optionsWithReactNodes = [
      {
        label: <div data-testid="custom-label">Custom Label</div>,
        value: "custom",
      },
      { label: "Regular Label", value: "regular" },
    ];

    render(<CheckboxGroup options={optionsWithReactNodes} />);

    expect(screen.getByTestId("custom-label")).toBeInTheDocument();
    expect(screen.getByText("Regular Label")).toBeInTheDocument();
  });

  it("passes the properties of an option to its checkbox", () => {
    const onChange = vitest.fn();
    render(
      <form aria-label="Interests">
        <CheckboxGroup
          options={[
            {
              label: "Travel",
              value: "travel",
              id: "travel-option",
              name: "interests",
              className: "size-5",
            },
          ]}
          onChange={onChange}
        />
      </form>,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Travel" });
    expect(checkbox).toHaveAttribute("id", "travel-option");
    expect(checkbox).toHaveClass("size-5");

    fireEvent.click(checkbox);

    expect(onChange).toHaveBeenCalledWith(["travel"]);
    const form = screen.getByRole<HTMLFormElement>("form");
    expect(new FormData(form).getAll("interests")).toEqual(["travel"]);
  });

  it("respects disabled options", () => {
    const optionsWithDisabled = [
      { label: "Enabled", value: "enabled" },
      { label: "Disabled", value: "disabled", disabled: true },
    ];

    render(<CheckboxGroup options={optionsWithDisabled} />);

    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[0]).not.toBeDisabled();
    expect(checkboxes[1]).toBeDisabled();
  });

  it("passes its intent to the options, unless an option has its own", () => {
    render(
      <CheckboxGroup
        intent="brand"
        options={[
          { label: "Open", value: "open" },
          { label: "Closed", value: "closed", intent: "neutral" },
        ]}
      />,
    );

    const getIntent = (name: string) =>
      screen.getByRole("checkbox", { name }).dataset.intent;
    expect(getIntent("Open")).toBe("brand");
    expect(getIntent("Closed")).toBe("neutral");
  });
});
