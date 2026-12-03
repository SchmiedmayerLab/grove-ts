//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { Separator, SeparatorText } from ".";

describe("Separator", () => {
  it("renders separator element if no children provided", () => {
    render(<Separator />);

    const element = screen.getByRole("separator");
    expect(element).toBeInTheDocument();
  });

  it("renders regular element if children provided", () => {
    render(<Separator>lorem</Separator>);

    const element = screen.queryByRole("separator");
    expect(element).not.toBeInTheDocument();
  });

  it("fills the full height when vertical", () => {
    render(<Separator orientation="vertical" />);

    const element = screen.getByRole("separator");
    expect(element).toHaveAttribute("aria-orientation", "vertical");
    expect(element).toHaveClass("h-full", "w-[1px]");
  });

  it("renders children", () => {
    render(
      <Separator>
        <SeparatorText>Lorem</SeparatorText>
      </Separator>,
    );

    const element = screen.getByText("Lorem");
    expect(element).toBeInTheDocument();
  });
});
