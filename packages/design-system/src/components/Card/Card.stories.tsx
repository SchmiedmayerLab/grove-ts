//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { Input } from "../Input";
import { Label } from "../Label";
import { Progress } from "../Progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  args: { children: <CardContent>Lorem ipsum</CardContent> },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {};

/**
 * Header with a title and description, followed by content.
 */
export const HeaderAndContent: Story = {
  args: {
    className: "w-96",
    children: (
      <>
        <CardHeader>
          <CardTitle>Enrollment</CardTitle>
          <CardDescription>Participants enrolled in the study</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-3xl font-semibold tracking-tight">
            184
            <span className="text-foreground-muted ml-1 text-base font-normal">
              / 240
            </span>
          </p>
          <Progress value={77} aria-label="Enrollment progress" />
        </CardContent>
      </>
    ),
  },
};

/**
 * Footer with actions under the content.
 */
export const WithFooter: Story = {
  args: {
    className: "w-96",
    children: (
      <>
        <CardHeader>
          <CardTitle>Study details</CardTitle>
          <CardDescription>Shown to participants in the app</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1.5">
          <Label htmlFor="card-study-name">Study name</Label>
          <Input id="card-study-name" defaultValue="Sleep and Activity" />
        </CardContent>
        <CardFooter>
          <Button>Save</Button>
          <Button variant="outline">Cancel</Button>
        </CardFooter>
      </>
    ),
  },
};

/**
 * Wrap the title and description to place an action next to them.
 */
export const HeaderAction: Story = {
  args: {
    className: "w-96",
    children: (
      <>
        <CardHeader className="justify-between">
          <div>
            <CardTitle>Daily survey</CardTitle>
            <CardDescription>Completion over the last 7 days</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            Export
          </Button>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-3xl font-semibold tracking-tight">89%</p>
          <Progress value={89} aria-label="Survey completion" />
        </CardContent>
      </>
    ),
  },
};

const sites = [
  { name: "Site A", participants: 82, status: "Enrolling" },
  { name: "Site B", participants: 64, status: "Enrolling" },
  { name: "Site C", participants: 38, status: "Paused" },
];

/**
 * The parts accept `className`, so custom layouts can change or remove the default spacing.
 * Here the content spans the whole card width.
 */
export const CustomLayout: Story = {
  args: {
    className: "w-96",
    children: (
      <>
        <CardHeader>
          <CardTitle>Sites</CardTitle>
        </CardHeader>
        <CardContent asChild className="divide-y border-t p-0">
          <ul>
            {sites.map((site) => (
              <li
                key={site.name}
                className="flex items-center justify-between px-5 py-3 text-sm"
              >
                <div>
                  <p className="font-medium">{site.name}</p>
                  <p className="text-foreground-muted">
                    {site.participants} participants
                  </p>
                </div>
                <Badge
                  variant={site.status === "Paused" ? "outline" : "subtle"}
                >
                  {site.status}
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter separated className="justify-between">
          <span className="text-foreground-muted text-sm">3 sites</span>
          <Button variant="outline" size="sm">
            Manage sites
          </Button>
        </CardFooter>
      </>
    ),
  },
};
