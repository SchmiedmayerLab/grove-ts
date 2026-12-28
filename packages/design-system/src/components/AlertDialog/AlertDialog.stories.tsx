//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { sleep } from "@/utils/dev";
import { type Size, sizes } from "@/utils/tailwind";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from ".";
import { Button } from "../Button";

interface FullAlertDialogProps {
  size?: Size;
}

const FullAlertDialog = ({ size }: FullAlertDialogProps) => (
  <AlertDialog>
    <AlertDialogTrigger asChild>
      <Button variant="outline">Archive study</Button>
    </AlertDialogTrigger>
    <AlertDialogContent size={size}>
      <AlertDialogHeader>
        <AlertDialogTitle>Archive this study?</AlertDialogTitle>
        <AlertDialogDescription>
          Participants can no longer submit data. You can restore the study from
          the archive at any time.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel />
        <AlertDialogAction>Archive</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);

const meta = {
  title: "Components/AlertDialog",
  component: FullAlertDialog,
  args: {
    size: "lg",
  },
  argTypes: {
    size: {
      control: { type: "select" },
      options: sizes,
    },
  },
} satisfies Meta<typeof FullAlertDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Opens with focus on the cancel button.
 * Escape cancels, a click outside does nothing.
 */
export const Default: Story = {};

/**
 * A destructive action has the `danger` intent.
 */
export const Danger: Story = {
  render: ({ size }) => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button intent="danger">Delete field</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this field?</AlertDialogTitle>
          <AlertDialogDescription>
            The field and its wording are removed from the draft. Collected
            responses are not changed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep field</AlertDialogCancel>
          <AlertDialogAction intent="danger">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

const PendingActionDialog = ({ size }: FullAlertDialogProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const publish = async () => {
    setIsPending(true);
    await sleep(1500);
    setIsPending(false);
    setIsOpen(false);
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button>Publish study</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size={size}>
        <AlertDialogHeader>
          <AlertDialogTitle>Publish this study?</AlertDialogTitle>
          <AlertDialogDescription>
            Participants see the new questionnaires right away.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel />
          <AlertDialogAction
            isPending={isPending}
            disabled={isPending}
            onClick={(event) => {
              event.preventDefault();
              void publish();
            }}
          >
            Publish
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

/**
 * Calling `event.preventDefault()` in the action keeps the alert dialog open while the request is pending.
 */
export const PendingAction: Story = {
  render: (args) => <PendingActionDialog {...args} />,
};
