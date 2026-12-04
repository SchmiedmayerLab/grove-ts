//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from ".";

describe("TableCaption", () => {
  it("names the table", () => {
    render(
      <Table>
        <TableCaption>Upcoming visits</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Participant</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Participant 1</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );

    expect(
      screen.getByRole("table", { name: "Upcoming visits" }),
    ).toBeInTheDocument();
  });
});
