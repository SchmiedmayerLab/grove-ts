//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../Button";
import { Input } from "../Input";
import {
  CollapsibleRoot,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./Collapsible";

const meta: Meta<typeof CollapsibleRoot> = {
  title: "Components/Collapsible",
  component: CollapsibleRoot,
};

export default meta;

type Story = StoryObj<typeof CollapsibleRoot>;

/**
 * Use props to control the state of the component.
 */
export const Default: Story = {
  render: () => (
    <CollapsibleRoot>
      <CollapsibleTrigger>Toggle</CollapsibleTrigger>
      <CollapsibleContent>Content to collapse</CollapsibleContent>
    </CollapsibleRoot>
  ),
};

/**
 * Example usage with basic styling
 */
export const Styled: Story = {
  render: () => (
    <CollapsibleRoot defaultOpen={true} className="flex flex-col gap-4">
      <CollapsibleTrigger asChild>
        <Button>Trigger</Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="bg-neutral-subtle rounded p-4">
          <p>This content can be expanded and collapsed with the button.</p>
          <p className="mt-2">The transition is smooth and performant.</p>
        </div>
      </CollapsibleContent>
    </CollapsibleRoot>
  ),
};

/**
 * Closed content stays mounted, so the text typed below survives closing and reopening.
 * While closed it is hidden from the keyboard and assistive technology:
 * Tab moves from the trigger straight to the button after the collapsible.
 * The page search of the browser still finds it: search for "How notes are used" to open it.
 */
export const FocusableContent: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <CollapsibleRoot className="flex flex-col gap-4">
        <CollapsibleTrigger asChild>
          <Button variant="outline">Add a note</Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="flex flex-col gap-2 p-1">
            <Input aria-label="Note" placeholder="Note" />
            <a
              href="#notes"
              className="focus-ring rounded-sm text-sm underline"
            >
              How notes are used
            </a>
          </div>
        </CollapsibleContent>
      </CollapsibleRoot>
      <Button>Save</Button>
    </div>
  ),
};
