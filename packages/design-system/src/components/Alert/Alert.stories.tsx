//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import {
  CircleAlert,
  CircleCheck,
  Info,
  NotebookPen,
  TriangleAlert,
} from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../Button";
import {
  Alert,
  AlertAction,
  AlertDescription,
  type AlertProps,
  AlertTitle,
  alertVariants,
} from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  argTypes: {
    intent: {
      options: Object.keys(alertVariants.intent),
      control: { type: "select" },
    },
    role: {
      options: ["status", "alert", "note"],
      control: { type: "select" },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-140 max-w-[calc(100vw-2rem)]">
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Alert>;

type AlertIntent = NonNullable<AlertProps["intent"]>;

const content: Record<
  AlertIntent,
  { icon: ReactNode; title: string; description: string; action: string }
> = {
  neutral: {
    icon: <NotebookPen />,
    title: "Draft questionnaire",
    description: "Participants see the questionnaire after you publish it.",
    action: "Publish",
  },
  info: {
    icon: <Info />,
    title: "Enrollment closes on Friday",
    description: "Participants can still join the study until then.",
    action: "Extend",
  },
  success: {
    icon: <CircleCheck />,
    title: "Invitation sent",
    description: "The participant receives an email with the next steps.",
    action: "Undo",
  },
  warning: {
    icon: <TriangleAlert />,
    title: "Three participants have no recent data",
    description: "Their last measurement is older than two weeks.",
    action: "Review",
  },
  danger: {
    icon: <CircleAlert />,
    title: "Saving the questionnaire failed",
    description: "The connection was lost. Your changes are still here.",
    action: "Retry",
  },
};

export const Default: Story = {
  render: (args) => (
    <Alert {...args}>
      <NotebookPen />
      <AlertTitle>{content.neutral.title}</AlertTitle>
      <AlertDescription>{content.neutral.description}</AlertDescription>
    </Alert>
  ),
};

const intents = Object.keys(content) as AlertIntent[];

/**
 * Every intent with an icon, and a control in `AlertAction` at the end of the alert.
 */
export const Intents: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      {intents.map((intent) => (
        <Alert key={intent} {...args} intent={intent}>
          {content[intent].icon}
          <AlertTitle>{content[intent].title}</AlertTitle>
          <AlertDescription>{content[intent].description}</AlertDescription>
          <AlertAction>
            <Button size="sm" variant="outline">
              {content[intent].action}
            </Button>
          </AlertAction>
        </Alert>
      ))}
    </div>
  ),
};

/**
 * A single line works with only a title or only a description.
 * An `xs` button fits next to it without making the alert taller.
 */
export const SingleLine: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Alert {...args} intent="success">
        <CircleCheck />
        <AlertTitle>Invitation sent</AlertTitle>
      </Alert>
      <Alert {...args} intent="danger">
        <CircleAlert />
        <AlertDescription>
          Saving the questionnaire failed. <a href="#">Check the status page</a>
          .
        </AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline">
            Retry
          </Button>
        </AlertAction>
      </Alert>
    </div>
  ),
};

/**
 * Classes turn the alert into a banner across the top of a page or panel.
 * The icon is optional, and without it the text starts at the edge of the alert.
 */
export const Banner: Story = {
  render: (args) => (
    <Alert
      {...args}
      intent="danger"
      className="rounded-none border-x-0 border-t-0"
    >
      <AlertDescription>
        The session was interrupted before the last message was sent.
      </AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">
          Retry
        </Button>
      </AlertAction>
    </Alert>
  ),
};
