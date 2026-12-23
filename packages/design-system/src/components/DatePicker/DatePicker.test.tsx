//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { pl } from "react-day-picker/locale";
import { vitest } from "vitest";
import { DatePicker } from ".";

describe("DatePicker", () => {
  it("renders date picker", () => {
    const onSelect = vitest.fn();
    render(
      <DatePicker mode="single" selected={undefined} onSelect={onSelect} />,
    );

    const queryGoToPrevMonth = () =>
      screen.queryByRole("button", {
        name: "Go to the Previous Month",
      });

    expect(queryGoToPrevMonth()).not.toBeInTheDocument();

    const trigger = screen.getByRole("button", { name: "Pick a date" });
    fireEvent.click(trigger);

    expect(queryGoToPrevMonth()).toBeInTheDocument();
  });

  it("formats the selected date in the provided locale", () => {
    render(
      <DatePicker mode="single" selected={new Date(2025, 0, 15)} locale={pl} />,
    );

    expect(
      screen.getByRole("button", { name: "15 stycznia 2025" }),
    ).toBeInTheDocument();
  });
});
