//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import { vitest } from "vitest";
import { NativeSelect } from ".";

describe("NativeSelect", () => {
  it("is a native select with its options and change events", () => {
    const onChange = vitest.fn();
    render(
      <NativeSelect aria-label="Fruit" defaultValue="" onChange={onChange}>
        <option value="">None</option>
        <optgroup label="Fruits">
          <option value="apple">Apple</option>
        </optgroup>
      </NativeSelect>,
    );
    const select = screen.getByRole("combobox", { name: "Fruit" });
    expect(select.tagName).toBe("SELECT");
    expect(select).toHaveClass("h-10", "native-select-chevron");

    fireEvent.change(select, { target: { value: "apple" } });

    expect(onChange).toHaveBeenCalledOnce();
    expect(select).toHaveValue("apple");
  });

  it("grows to show its options when it allows several", () => {
    render(
      <NativeSelect aria-label="Fruits" multiple>
        <option value="apple">Apple</option>
      </NativeSelect>,
    );
    const select = screen.getByRole("listbox", { name: "Fruits" });
    expect(select).toHaveClass("h-auto");
    expect(select).not.toHaveClass("h-10");
    expect(select).not.toHaveClass("native-select-chevron");
  });
});
