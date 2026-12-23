//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  logPerformance,
  notImplementedAlert,
  notImplementedError,
  sleep,
} from "./dev";

describe("sleep", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("resolves after the provided time", async () => {
    vi.useFakeTimers();
    const onResolve = vi.fn();
    void sleep(100).then(onResolve);

    await vi.advanceTimersByTimeAsync(99);
    expect(onResolve).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    expect(onResolve).toHaveBeenCalledOnce();
  });
});

describe("logPerformance", () => {
  it("returns the callback's result and logs its measurement", () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);

    expect(logPerformance("sum", () => 1 + 2)).toBe(3);
    expect(info).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ name: "sum", entryType: "measure" }),
    );

    info.mockRestore();
  });
});

describe("notImplementedError", () => {
  it("throws", () => {
    expect(() => notImplementedError()).toThrow("Not implemented");
  });
});

describe("notImplementedAlert", () => {
  it("shows an alert", () => {
    const alert = vi.spyOn(window, "alert").mockImplementation(() => undefined);

    notImplementedAlert();
    expect(alert).toHaveBeenCalledExactlyOnceWith("Not implemented");

    alert.mockRestore();
  });
});
