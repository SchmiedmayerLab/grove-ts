//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { Button } from ".";

describe("Button", () => {
  it("renders element with button role", () => {
    render(<Button />);

    const element = screen.getByRole("button");
    expect(element).toBeInTheDocument();
  });

  it("renders children", () => {
    render(<Button>Lorem</Button>);

    const element = screen.getByText("Lorem");
    expect(element).toBeInTheDocument();
  });

  it("supports asChild property to render other type of elements with button classes", () => {
    render(
      <Button asChild>
        <a href="http://example.com" />
      </Button>,
    );

    const button = screen.queryByRole("button");
    expect(button).not.toBeInTheDocument();
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("class");
  });

  it("sets type button by default and lets it be changed", () => {
    render(
      <>
        <Button>Save draft</Button>
        <Button type="submit">Submit</Button>
      </>,
    );

    expect(screen.getByRole("button", { name: "Save draft" })).toHaveAttribute(
      "type",
      "button",
    );
    expect(screen.getByRole("button", { name: "Submit" })).toHaveAttribute(
      "type",
      "submit",
    );
  });

  it("does not pass a type to the child with asChild", () => {
    render(
      <Button asChild>
        <a href="https://example.com">Visit</a>
      </Button>,
    );

    expect(screen.getByRole("link", { name: "Visit" })).not.toHaveAttribute(
      "type",
    );
  });

  it("supports isPending", () => {
    const queryButtonPending = () =>
      screen.queryByTestId("buttonPendingLoader");
    const { rerender } = render(<Button isPending={false}>Lorem</Button>);

    expect(queryButtonPending()).not.toBeInTheDocument();

    rerender(<Button isPending>Lorem</Button>);

    expect(queryButtonPending()).toBeInTheDocument();
    const loadingButton = screen.getByRole("button");
    // Button should still render it's underlying content, but invisible
    // To maintain buttons width
    expect(loadingButton).toHaveTextContent("Lorem");
  });

  it("is neutral, or informative as a link, unless an intent is passed", () => {
    render(
      <>
        <Button>Save</Button>
        <Button variant="link">Details</Button>
        <Button variant="link" intent="danger">
          Remove
        </Button>
      </>,
    );

    const getIntent = (name: string) =>
      screen.getByRole("button", { name }).dataset.intent;
    expect(getIntent("Save")).toBe("neutral");
    expect(getIntent("Details")).toBe("info");
    expect(getIntent("Remove")).toBe("danger");
  });
});
