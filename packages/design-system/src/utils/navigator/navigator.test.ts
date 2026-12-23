//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { getNavigatorLanguage } from "./navigator";

const mockNavigator = (languages: string[], language: string) => {
  vi.spyOn(navigator, "languages", "get").mockReturnValue(languages);
  vi.spyOn(navigator, "language", "get").mockReturnValue(language);
};

describe("getNavigatorLanguage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("returns the first preferred language that is not empty", () => {
    mockNavigator(["", "pl-PL", "de-DE"], "de-DE");
    expect(getNavigatorLanguage()).toBe("pl-PL");
  });

  it("uses the browser language without preferred languages", () => {
    mockNavigator([], "de-DE");
    expect(getNavigatorLanguage()).toBe("de-DE");
  });

  it("falls back to en-US without any language", () => {
    mockNavigator([], "");
    expect(getNavigatorLanguage()).toBe("en-US");
  });

  it("falls back to en-US on the server", () => {
    mockNavigator(["pl-PL"], "pl-PL");
    vi.stubGlobal("window", undefined);
    expect(getNavigatorLanguage()).toBe("en-US");
  });
});
