//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta } from "@storybook/react";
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
