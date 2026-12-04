//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { Error } from ".";

describe("Error", () => {
  it("renders message", () => {
    render(<Error>Lorem</Error>);

    const element = screen.getByText("Lorem");
    expect(element).toBeInTheDocument();
  });

  it("renders empty paragraph to preserve space for the message", () => {
    render(<Error />);

    const element = screen.getByRole("paragraph");
    expect(element).toBeInTheDocument();
  });

  it("renders nothing when checkEmpty is enabled", () => {
    render(<Error checkEmpty />);

    const element = screen.queryByRole("paragraph");
    expect(element).not.toBeInTheDocument();
  });

  it("announces a message", () => {
    render(<Error>Lorem</Error>);

    expect(screen.getByRole("alert")).toHaveTextContent("Lorem");
  });

  it("is not an alert while it is empty", () => {
    render(<Error />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
