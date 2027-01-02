//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { act, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/Dialog";
import { GroveProvider } from "@/GroveProvider";
import { Tooltip, TooltipProvider } from ".";

const router = {
  Link: (props: ComponentProps<"a">) => <a {...props} />,
};

describe("Tooltip", () => {
  it("renders accessible tooltip", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip tooltip="Lorem">
        <button type="button" />
      </Tooltip>,
    );

    const tooltip = screen.queryByRole("tooltip");
    expect(tooltip).not.toBeInTheDocument();

    const trigger = screen.getByRole("button");
    await user.hover(trigger);

    const tooltip2 = await screen.findByRole("tooltip");
    expect(tooltip2).toBeInTheDocument();
    expect(trigger).toHaveAccessibleDescription("Lorem");
  });

  it("supports controlled state", () => {
    render(
      <Tooltip tooltip="Lorem" open={true}>
        <button type="button" />
      </Tooltip>,
    );

    const tooltip = screen.getByRole("tooltip");
    expect(tooltip).toBeInTheDocument();
  });

  it("renders without a trigger", () => {
    render(<Tooltip tooltip="Lorem" />);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders the content in a portal, outside a clipping ancestor", () => {
    render(
      <div data-testid="clipping" className="overflow-hidden">
        <Tooltip tooltip="Lorem" open>
          <button type="button" />
        </Tooltip>
      </div>,
    );

    expect(screen.getByTestId("clipping")).not.toContainElement(
      screen.getByRole("tooltip"),
    );
  });

  it("renders the content into the root of the GroveProvider", () => {
    const root = document.createElement("div");
    document.body.append(root);
    render(
      <GroveProvider router={router} colorScheme="dark" root={root}>
        <Tooltip tooltip="Lorem" open>
          <button type="button" />
        </Tooltip>
      </GroveProvider>,
    );

    expect(root).toContainElement(screen.getByRole("tooltip"));
    root.remove();
  });

  it("stays visible to assistive technology inside a modal dialog", () => {
    render(
      <Dialog open>
        <DialogContent>
          <DialogTitle>Consent</DialogTitle>
          <Tooltip tooltip="Check the consent first">
            <button type="button">Accept</button>
          </Tooltip>
        </DialogContent>
      </Dialog>,
    );

    const trigger = screen.getByRole("button", { name: "Accept" });
    act(() => trigger.focus());

    // The dialog hides the rest of the page from the accessibility tree.
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    expect(trigger).toHaveAccessibleDescription("Check the consent first");
  });

  describe("provider", () => {
    beforeEach(() => {
      // Testing Library waits for a real timeout after every user event.
      vi.useFakeTimers({ shouldAdvanceTime: true });
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    const neighbours = ["First", "Second"].map((label) => (
      <Tooltip
        key={label}
        tooltip={`${label} tooltip`}
        delayDuration={500}
        // jsdom has no layout, so the grace area of hoverable content would keep the tooltip open.
        disableHoverableContent
      >
        <button type="button">{label}</button>
      </Tooltip>
    ));

    const moveFromFirstToSecond = async () => {
      const user = userEvent.setup({ delay: null });
      await user.hover(screen.getByRole("button", { name: "First" }));
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(screen.getByRole("tooltip")).toHaveTextContent("First");
      await user.unhover(screen.getByRole("button", { name: "First" }));
      await user.hover(screen.getByRole("button", { name: "Second" }));
    };

    it.each([
      [
        "TooltipProvider",
        <TooltipProvider key="tooltip">{neighbours}</TooltipProvider>,
      ],
      [
        "GroveProvider",
        <GroveProvider key="grove" router={router}>
          {neighbours}
        </GroveProvider>,
      ],
    ])(
      "shares the delay between neighbouring tooltips under a %s",
      async (_, node) => {
        render(node);

        await moveFromFirstToSecond();

        expect(screen.getByRole("tooltip")).toHaveTextContent("Second");
      },
    );

    it("creates its own provider without one above", async () => {
      render(neighbours);

      await moveFromFirstToSecond();

      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
      act(() => {
        vi.advanceTimersByTime(500);
      });
      expect(screen.getByRole("tooltip")).toHaveTextContent("Second");
    });
  });
});
