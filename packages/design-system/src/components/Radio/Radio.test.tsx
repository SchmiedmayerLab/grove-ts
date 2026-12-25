//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { vitest } from "vitest";
import { RadioRoot, Radio } from "./Radio";

describe("Radio", () => {
  it("renders radio inputs", () => {
    const onSelectedChange1 = vitest.fn();
    const onSelectedChange2 = vitest.fn();

    render(
      <RadioRoot defaultValue="option1" aria-label="Example Radio Input">
        <Radio
          value="option1"
          id="option1"
          onChange={onSelectedChange1}
          data-testid="option1"
        />
        <Radio
          value="option2"
          id="option2"
          onChange={onSelectedChange2}
          data-testid="option2"
        />
      </RadioRoot>,
    );

    const option1 = screen.getByTestId("option1");
    const option2 = screen.getByTestId("option2");

    fireEvent.click(option1);
    expect(option1).toBeChecked();
    expect(option2).not.toBeChecked();

    fireEvent.click(option2);
    expect(option2).toBeChecked();
    expect(option1).not.toBeChecked();
  });

  it("draws the dot from its state, without an indicator element", () => {
    render(
      <RadioRoot defaultValue="a" aria-label="Choice">
        <Radio value="a" data-testid="a" />
        <Radio value="b" data-testid="b" />
      </RadioRoot>,
    );
    const b = screen.getByTestId("b");
    expect(b).toBeEmptyDOMElement();
    expect(b).toHaveClass("data-[state=checked]:after:bg-primary");
    expect(b).toHaveClass(
      "forced-colors:data-[state=checked]:after:bg-[Highlight]",
    );
    expect(b).toHaveAttribute("data-state", "unchecked");

    fireEvent.click(b);

    expect(b).toHaveAttribute("data-state", "checked");
    expect(screen.getByTestId("a")).toHaveAttribute("data-state", "unchecked");
  });
});
