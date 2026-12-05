//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { vitest } from "vitest";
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
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-busy");
    expect(screen.getByRole("button")).not.toHaveAttribute("aria-disabled");

    rerender(<Button isPending>Lorem</Button>);

    expect(queryButtonPending()).toBeInTheDocument();
    const loadingButton = screen.getByRole("button");
    // Button should still render it's underlying content, but transparent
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

  describe("pending state", () => {
    it("keeps its accessible name and reports that it is busy", () => {
      render(<Button isPending>Save changes</Button>);

      const button = screen.getByRole("button", { name: "Save changes" });
      expect(button).toHaveAttribute("aria-busy", "true");
      expect(button).toHaveAttribute("aria-disabled", "true");
      expect(button).toBeEnabled();
    });

    it("ignores clicks, Enter, and Space", async () => {
      const user = userEvent.setup();
      const onClick = vitest.fn();
      const onParentClick = vitest.fn();
      render(
        <div onClick={onParentClick}>
          <Button isPending onClick={onClick}>
            Save changes
          </Button>
        </div>,
      );

      const button = screen.getByRole("button", { name: "Save changes" });
      await user.tab();
      expect(button).toHaveFocus();
      await user.keyboard("{Enter} ");
      await user.click(button);

      expect(onClick).not.toHaveBeenCalled();
      expect(onParentClick).not.toHaveBeenCalled();
    });

    it("stays focused when it becomes pending", async () => {
      const user = userEvent.setup();
      const { rerender } = render(<Button>Save changes</Button>);

      await user.tab();
      rerender(<Button isPending>Save changes</Button>);

      expect(
        screen.getByRole("button", { name: "Save changes" }),
      ).toHaveFocus();
    });

    it("does not submit its form", async () => {
      const user = userEvent.setup();
      const onSubmit = vitest.fn((event: { preventDefault: () => void }) => {
        event.preventDefault();
      });
      render(
        <form onSubmit={onSubmit}>
          <input aria-label="Study name" />
          <Button type="submit" isPending>
            Create study
          </Button>
        </form>,
      );

      await user.click(screen.getByRole("button", { name: "Create study" }));
      await user.type(
        screen.getByRole("textbox", { name: "Study name" }),
        "Pilot{Enter}",
      );

      expect(onSubmit).not.toHaveBeenCalled();
    });

    it("makes the element rendered with asChild the pending button", () => {
      render(
        <Button asChild isPending>
          <a href="#participants">Participants</a>
        </Button>,
      );

      const link = screen.getByRole("link", { name: "Participants" });
      expect(link).toHaveAttribute("data-slot", "button");
      expect(link).toHaveAttribute("aria-busy", "true");
      expect(link).toHaveAttribute("aria-disabled", "true");
      expect(link).toContainElement(screen.getByTestId("buttonPendingLoader"));
    });

    it("does not follow a link rendered with asChild", async () => {
      const user = userEvent.setup();
      const onLinkClick = vitest.fn();
      render(
        <Button asChild isPending>
          <a href="#participants" onClick={onLinkClick}>
            Participants
          </a>
        </Button>,
      );

      await user.click(screen.getByRole("link", { name: "Participants" }));

      expect(onLinkClick).not.toHaveBeenCalled();
      expect(window.location.hash).toBe("");
    });

    it("activates again when it is no longer pending", async () => {
      const user = userEvent.setup();
      const onClick = vitest.fn();
      const onClickCapture = vitest.fn();
      const { rerender } = render(
        <Button isPending onClick={onClick} onClickCapture={onClickCapture}>
          Save changes
        </Button>,
      );
      await user.click(screen.getByRole("button"));
      rerender(
        <Button
          isPending={false}
          onClick={onClick}
          onClickCapture={onClickCapture}
        >
          Save changes
        </Button>,
      );
      await user.click(screen.getByRole("button"));

      expect(onClickCapture).toHaveBeenCalledTimes(1);
      expect(onClick).toHaveBeenCalledTimes(1);
    });
  });
});
