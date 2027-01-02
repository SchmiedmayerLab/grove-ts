//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { vitest } from "vitest";
import { DialogHeader, DialogTitle } from "@/components/Dialog";
import {
  ConsentDialog,
  ConsentDialogCheckbox,
  ConsentDialogContent,
  ConsentDialogSubmit,
} from ".";

describe("ConsentDialog", () => {
  it("renders dialog with all components", () => {
    const onSubmit = vitest.fn();
    render(
      <ConsentDialog open={true}>
        <ConsentDialogContent>
          <p>Test content</p>
        </ConsentDialogContent>
        <ConsentDialogCheckbox label="Test checkbox" />
        <ConsentDialogSubmit onClick={onSubmit}>Submit</ConsentDialogSubmit>
      </ConsentDialog>,
    );

    expect(screen.getByText("Test content")).toBeInTheDocument();
    expect(screen.getByText("Test checkbox")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("disables submit button until checkbox is checked", () => {
    const onSubmit = vitest.fn();
    render(
      <ConsentDialog open={true}>
        <DialogHeader>
          <DialogTitle>Test</DialogTitle>
        </DialogHeader>
        <ConsentDialogCheckbox label="Test checkbox" />
        <ConsentDialogSubmit onClick={onSubmit}>Submit</ConsentDialogSubmit>
      </ConsentDialog>,
    );

    const submitButton = screen.getByRole("button", { name: "Submit" });
    expect(submitButton).toBeDisabled();

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);
    expect(submitButton).not.toBeDisabled();

    fireEvent.click(submitButton);
    expect(onSubmit).toHaveBeenCalled();
  });

  it("explains with a custom tooltip why the submit button is disabled", async () => {
    const user = userEvent.setup();
    render(
      <ConsentDialog open={true}>
        <DialogHeader>
          <DialogTitle>Test</DialogTitle>
        </DialogHeader>
        <ConsentDialogCheckbox label="Test checkbox" />
        <ConsentDialogSubmit tooltip="Read the consent first">
          Submit
        </ConsentDialogSubmit>
      </ConsentDialog>,
    );

    await user.hover(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByRole("tooltip")).toHaveTextContent(
      "Read the consent first",
    );

    await user.click(screen.getByRole("checkbox"));
    await user.hover(screen.getByRole("button", { name: "Submit" }));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("prevents dialog from closing", () => {
    render(
      <ConsentDialog open={true}>
        <DialogHeader>
          <DialogTitle>Test</DialogTitle>
        </DialogHeader>
        <ConsentDialogCheckbox label="Test checkbox" />
        <ConsentDialogSubmit>Submit</ConsentDialogSubmit>
      </ConsentDialog>,
    );

    // Try to close the dialog by clicking outside
    const backdrop = screen.getByTestId("dialogOverlay");
    fireEvent.click(backdrop);

    expect(screen.getByText("Test")).toBeInTheDocument();
  });
});
