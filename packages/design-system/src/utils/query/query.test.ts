//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { parseUnknownError } from "./query";

describe("parseUnknownError", () => {
  it("returns messages of errors and strings", () => {
    expect(parseUnknownError(new Error("Failed"))).toBe("Failed");
    expect(parseUnknownError("Failed")).toBe("Failed");
  });

  it("returns the fallback message for other values", () => {
    expect(parseUnknownError({})).toBe("Unknown error happened");
    expect(parseUnknownError({}, "Nieznany błąd")).toBe("Nieznany błąd");
  });
});
