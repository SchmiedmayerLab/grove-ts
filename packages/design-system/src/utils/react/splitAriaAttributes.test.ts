//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { splitAriaAttributes } from "./splitAriaAttributes";

describe("splitAriaAttributes", () => {
  it("separates the aria attributes from the other properties", () => {
    const [ariaAttributes, rest] = splitAriaAttributes({
      "aria-label": "Visit date",
      "aria-invalid": true,
      "data-testid": "visit",
      mode: "single",
    });

    expect(ariaAttributes).toEqual({
      "aria-label": "Visit date",
      "aria-invalid": true,
    });
    expect(rest).toEqual({ "data-testid": "visit", mode: "single" });
  });
});
