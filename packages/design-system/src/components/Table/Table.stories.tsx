//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./Table";

const meta: Meta<typeof Table> = {
  title: "Components/Table",
  component: Table,
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const Default = () => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Age</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>John</TableCell>
        <TableCell>17</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Doe</TableCell>
        <TableCell>35</TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell>Sum</TableCell>
        <TableCell>52</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
);

/**
 * `TableCaption` names the table for screen readers and shows the name below it.
 * Use `sr-only` to keep the name for screen readers only.
 */
export const WithCaption = () => (
  <Table>
    <TableCaption>Upcoming visits</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Participant</TableHead>
        <TableHead>Date</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>Participant 1</TableCell>
        <TableCell>Monday</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Participant 2</TableCell>
        <TableCell>Thursday</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);

const participants = [
  { id: "P-0001", site: "North Campus Clinic" },
  { id: "P-0002", site: "Riverside" },
  { id: "P-0003", site: "Downtown Cardiology Research Center" },
];

/**
 * Rows with `onClick` join the tab order, show a focus ring, and are activated with Enter and Space.
 * Press Tab to focus a row.
 * The button in a row keeps its own clicks and keys, and does not open the row.
 */
export const ClickableRows = () => {
  const [lastAction, setLastAction] = useState("No participant opened");
  return (
    <div className="flex flex-col gap-4 p-5">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Participant</TableHead>
            <TableHead>Site</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {participants.map((participant) => (
            <TableRow
              key={participant.id}
              onClick={() => setLastAction(`Opened ${participant.id}`)}
            >
              <TableCell>{participant.id}</TableCell>
              <TableCell>{participant.site}</TableCell>
              <TableCell>
                <Button
                  size="sm"
                  variant="outline"
                  aria-label={`Message ${participant.id}`}
                  onClick={() => setLastAction(`Messaged ${participant.id}`)}
                >
                  Message
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p className="text-foreground-muted text-sm" role="status">
        {lastAction}
      </p>
    </div>
  );
};
