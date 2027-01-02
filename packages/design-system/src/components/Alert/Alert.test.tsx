//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { Alert, AlertAction, AlertDescription, AlertTitle } from ".";

describe("Alert", () => {
  it("renders the title, the description and the action", () => {
    render(
      <Alert>
        <AlertTitle>Enrollment closes on Friday</AlertTitle>
        <AlertDescription>Participants can still join.</AlertDescription>
        <AlertAction>
          <button type="button">Extend</button>
        </AlertAction>
      </Alert>,
    );

    const alert = screen.getByRole("status");
    expect(alert).toHaveTextContent("Enrollment closes on Friday");
    expect(alert).toHaveTextContent("Participants can still join.");
    expect(screen.getByRole("button", { name: "Extend" })).toBeInTheDocument();
  });

  it("announces politely by default", () => {
    render(<Alert intent="warning">Storage is almost full</Alert>);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Storage is almost full",
    );
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("announces the danger intent immediately", () => {
    render(<Alert intent="danger">Saving failed</Alert>);

    expect(screen.getByRole("alert")).toHaveTextContent("Saving failed");
  });

  it("lets the role be overridden", () => {
    render(
      <>
        <Alert role="note">Static note</Alert>
        <Alert intent="danger" role="status">
          Quiet error
        </Alert>
      </>,
    );

    expect(screen.getByRole("note")).toHaveTextContent("Static note");
    expect(screen.getByRole("status")).toHaveTextContent("Quiet error");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("renders the title and the description as the child element", () => {
    render(
      <Alert role="note">
        <AlertTitle asChild>
          <h2>Before you start</h2>
        </AlertTitle>
        <AlertDescription asChild>
          <p>Charge the device.</p>
        </AlertDescription>
      </Alert>,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Before you start" }),
    ).toHaveAttribute("data-slot", "alert-title");
    expect(screen.getByRole("paragraph")).toHaveAttribute(
      "data-slot",
      "alert-description",
    );
  });
});
