//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { vitest } from "vitest";
import { RadioGroup } from "./RadioGroup";

describe("RadioGroup component", () => {
  const options = [
    { label: "Option 1", value: "option1" },
    { label: "Option 2", value: "option2" },
    { label: "Option 3", value: "option3" },
  ];

  it("renders all options with labels", () => {
    render(<RadioGroup options={options} />);

    expect(screen.getByText("Option 1")).toBeInTheDocument();
    expect(screen.getByText("Option 2")).toBeInTheDocument();
    expect(screen.getByText("Option 3")).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
  });

  it("disables a single option", () => {
    const onChange = vitest.fn();
    render(
      <RadioGroup
        options={[
          { label: "Open", value: "open" },
          { label: "Closed", value: "closed", disabled: true },
        ]}
        onChange={onChange}
      />,
    );

    const disabledOption = screen.getByRole("radio", { name: "Closed" });
    expect(screen.getByRole("radio", { name: "Open" })).toBeEnabled();
    expect(disabledOption).toBeDisabled();

    fireEvent.click(disabledOption);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("passes the properties of an option to its radio", () => {
    render(
      <RadioGroup
        options={[
          { label: "Open", value: "open", id: "open", className: "size-5" },
        ]}
      />,
    );

    const radio = screen.getByRole("radio", { name: "Open" });
    expect(radio).toHaveAttribute("id", "open");
    expect(radio).toHaveClass("size-5");
  });

  it("respects the defaultValue prop", () => {
    render(<RadioGroup options={options} defaultValue="option2" />);

    const radios = screen.getAllByRole("radio");
    expect(radios[0]).not.toBeChecked();
    expect(radios[1]).toBeChecked();
    expect(radios[2]).not.toBeChecked();
  });

  it("respects the value prop (controlled component)", () => {
    render(<RadioGroup options={options} value="option3" />);

    const radios = screen.getAllByRole("radio");
    expect(radios[0]).not.toBeChecked();
    expect(radios[1]).not.toBeChecked();
    expect(radios[2]).toBeChecked();
  });

  it("calls onChange when a radio is selected", () => {
    const handleChange = vitest.fn();

    render(<RadioGroup options={options} onChange={handleChange} />);

    fireEvent.click(screen.getByRole("radio", { name: "Option 2" }));

    expect(handleChange).toHaveBeenCalledWith("option2");
  });

  it("works with ReactNode labels", () => {
    const optionsWithReactNodes = [
      {
        label: <div data-testid="custom-label">Custom Label</div>,
        value: "custom",
      },
      { label: "Regular Label", value: "regular" },
    ];

    render(<RadioGroup options={optionsWithReactNodes} />);

    expect(screen.getByTestId("custom-label")).toBeInTheDocument();
    expect(screen.getByText("Regular Label")).toBeInTheDocument();
  });

  it("passes its intent to the options, unless an option has its own", () => {
    render(
      <RadioGroup
        intent="brand"
        options={[
          { label: "Open", value: "open" },
          { label: "Closed", value: "closed", intent: "neutral" },
        ]}
      />,
    );

    const getIntent = (name: string) =>
      screen.getByRole("radio", { name }).dataset.intent;
    expect(getIntent("Open")).toBe("brand");
    expect(getIntent("Closed")).toBe("neutral");
  });
});
