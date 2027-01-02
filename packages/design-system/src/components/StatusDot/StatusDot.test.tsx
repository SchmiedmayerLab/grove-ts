//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { StatusDot } from "./StatusDot";

describe("StatusDot", () => {
  it("renders status dot element", () => {
    render(<StatusDot />);

    const element = screen.getByRole("img");

    expect(element).toBeInTheDocument();
  });

  it("applies custom className correctly", () => {
    render(<StatusDot className="custom-class" />);
    expect(screen.getByRole("img")).toHaveClass("custom-class");
  });

  it("renders all intents without errors", () => {
    const intents = [
      "neutral",
      "brand",
      "success",
      "warning",
      "danger",
      "info",
    ] as const;
    intents.forEach((intent) => {
      render(<StatusDot intent={intent} />);
    });
  });

  it("applies the correct aria label", () => {
    render(<StatusDot intent="success" />);

    const element = screen.getByRole("img");

    expect(element).toHaveAttribute("aria-label", "Success status");
  });

  it("removes the aria label, if aria-hidden is true", () => {
    render(<StatusDot intent="success" aria-hidden />);

    const element = screen.getByRole("img", { hidden: true });

    expect(element).not.toHaveAttribute("aria-label");
  });

  it("has a fallback aria label, if a 'null' intent is provided", () => {
    render(<StatusDot intent={null} />);

    const element = screen.getByRole("img");

    expect(element).toHaveAttribute("aria-label", "Status indicator");
  });
});
