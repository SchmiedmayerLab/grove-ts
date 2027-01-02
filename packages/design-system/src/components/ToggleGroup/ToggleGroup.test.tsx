//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState } from "react";
import { ToggleGroup, ToggleGroupItem, type ToggleGroupProps } from ".";

type ViewSwitchProps = Omit<
  Extract<ToggleGroupProps, { type: "single" }>,
  "type"
>;

const ViewSwitch = (props: ViewSwitchProps) => (
  <ToggleGroup aria-label="Document view" {...props} type="single">
    <ToggleGroupItem value="preview">Preview</ToggleGroupItem>
    <ToggleGroupItem value="editor">Visual editor</ToggleGroupItem>
    <ToggleGroupItem value="markdown">Markdown</ToggleGroupItem>
  </ToggleGroup>
);

const getRadio = (name: string) => screen.getByRole("radio", { name });

describe("ToggleGroup", () => {
  describe("single", () => {
    it("renders a named radio group whose checked item follows the value", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <ViewSwitch defaultValue="preview" onValueChange={onValueChange} />,
      );

      const group = screen.getByRole("radiogroup", { name: "Document view" });
      expect(group).toHaveAttribute("data-slot", "toggle-group");
      expect(getRadio("Preview")).toHaveAttribute("aria-checked", "true");
      expect(getRadio("Markdown")).toHaveAttribute("aria-checked", "false");
      expect(getRadio("Markdown")).not.toHaveAttribute("aria-pressed");

      await user.click(getRadio("Markdown"));
      expect(onValueChange).toHaveBeenLastCalledWith("markdown");
      expect(getRadio("Markdown")).toHaveAttribute("aria-checked", "true");
      expect(getRadio("Preview")).toHaveAttribute("aria-checked", "false");
    });

    it("enters on the checked item with Tab and moves focus with the arrow keys", async () => {
      const user = userEvent.setup();
      render(
        <>
          <button type="button">Before</button>
          <ViewSwitch defaultValue="editor" />
          <button type="button">After</button>
        </>,
      );

      await user.click(screen.getByRole("button", { name: "Before" }));
      await user.tab();
      expect(getRadio("Visual editor")).toHaveFocus();

      await user.keyboard("{ArrowRight}");
      expect(getRadio("Markdown")).toHaveFocus();
      await user.keyboard("{ArrowRight}");
      expect(getRadio("Preview")).toHaveFocus();
      await user.keyboard("{ArrowLeft}");
      expect(getRadio("Markdown")).toHaveFocus();
      await user.keyboard("{ArrowUp}");
      expect(getRadio("Visual editor")).toHaveFocus();
      await user.keyboard("{ArrowDown}");
      expect(getRadio("Markdown")).toHaveFocus();

      // Moving the focus does not change the value, Space does.
      expect(getRadio("Visual editor")).toHaveAttribute("aria-checked", "true");
      await user.keyboard(" ");
      expect(getRadio("Markdown")).toHaveAttribute("aria-checked", "true");
      expect(getRadio("Visual editor")).toHaveAttribute(
        "aria-checked",
        "false",
      );

      await user.tab();
      expect(screen.getByRole("button", { name: "After" })).toHaveFocus();
      await user.tab({ shift: true });
      expect(getRadio("Markdown")).toHaveFocus();
    });

    it("keeps one item checked when the change handler ignores an empty value", async () => {
      const user = userEvent.setup();
      const Controlled = () => {
        const [view, setView] = useState("preview");
        return (
          <ViewSwitch
            value={view}
            onValueChange={(next) => {
              if (next) setView(next);
            }}
          />
        );
      };
      render(<Controlled />);

      await user.click(getRadio("Preview"));
      expect(getRadio("Preview")).toHaveAttribute("aria-checked", "true");

      await user.click(getRadio("Markdown"));
      expect(getRadio("Markdown")).toHaveAttribute("aria-checked", "true");
      expect(getRadio("Preview")).toHaveAttribute("aria-checked", "false");
    });

    it("skips disabled items with the arrow keys", async () => {
      const user = userEvent.setup();
      render(
        <ToggleGroup type="single" aria-label="Document view">
          <ToggleGroupItem value="preview">Preview</ToggleGroupItem>
          <ToggleGroupItem value="editor" disabled>
            Visual editor
          </ToggleGroupItem>
          <ToggleGroupItem value="markdown">Markdown</ToggleGroupItem>
        </ToggleGroup>,
      );

      await user.tab();
      expect(getRadio("Preview")).toHaveFocus();
      await user.keyboard("{ArrowRight}");
      expect(getRadio("Markdown")).toHaveFocus();
    });
  });

  describe("multiple", () => {
    it("renders a toolbar of toggle buttons and reports every pressed item", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <ToggleGroup
          type="multiple"
          aria-label="Filters"
          defaultValue={["active"]}
          onValueChange={onValueChange}
        >
          <ToggleGroupItem value="active">Active</ToggleGroupItem>
          <ToggleGroupItem value="paused">Paused</ToggleGroupItem>
          <ToggleGroupItem value="closed">Closed</ToggleGroupItem>
        </ToggleGroup>,
      );

      expect(
        screen.getByRole("toolbar", { name: "Filters" }),
      ).toBeInTheDocument();
      const active = screen.getByRole("button", { name: "Active" });
      const paused = screen.getByRole("button", { name: "Paused" });
      expect(active).toHaveAttribute("aria-pressed", "true");
      expect(paused).toHaveAttribute("aria-pressed", "false");

      await user.tab();
      expect(active).toHaveFocus();
      await user.keyboard("{ArrowRight}");
      expect(paused).toHaveFocus();
      await user.keyboard("{Enter}");
      expect(onValueChange).toHaveBeenLastCalledWith(["active", "paused"]);
      expect(paused).toHaveAttribute("aria-pressed", "true");

      await user.keyboard("{ArrowLeft} ");
      expect(active).toHaveFocus();
      expect(onValueChange).toHaveBeenLastCalledWith(["paused"]);
      expect(active).toHaveAttribute("aria-pressed", "false");
    });

    it("ignores every item while the group is disabled", async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <ToggleGroup
          type="multiple"
          aria-label="Filters"
          disabled
          onValueChange={onValueChange}
        >
          <ToggleGroupItem value="active" disabled={false}>
            Active
          </ToggleGroupItem>
        </ToggleGroup>,
      );

      const active = screen.getByRole("button", { name: "Active" });
      expect(active).toBeDisabled();
      await user.click(active);
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  it("works with the arrow keys as a vertical segmented control", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ViewSwitch
        orientation="vertical"
        variant="outline"
        spacing={0}
        defaultValue="preview"
        onValueChange={onValueChange}
      />,
    );

    expect(
      screen.getByRole("radiogroup", { name: "Document view" }),
    ).toHaveAttribute("aria-orientation", "vertical");

    await user.tab();
    expect(getRadio("Preview")).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(getRadio("Visual editor")).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("editor");
  });

  it("passes variant, intent and size to every item, which can override them", () => {
    render(
      <ToggleGroup
        type="single"
        aria-label="Document view"
        variant="outline"
        intent="brand"
        size="sm"
      >
        <ToggleGroupItem value="preview">Preview</ToggleGroupItem>
        <ToggleGroupItem
          value="markdown"
          variant="ghost"
          intent="neutral"
          size="lg"
        >
          Markdown
        </ToggleGroupItem>
      </ToggleGroup>,
    );

    expect(getRadio("Preview").dataset).toMatchObject({
      variant: "outline",
      intent: "brand",
      size: "sm",
    });
    expect(getRadio("Markdown").dataset).toMatchObject({
      variant: "ghost",
      intent: "neutral",
      size: "lg",
    });
  });
});
