//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { darkTheme } from "./dark";
import { lightTheme } from "./light";
import type { Theme } from "./utils";

/** Relative luminance of an `rgb(r g b)` color, as defined by WCAG 2.2. */
const luminance = (color: string) => {
  const channels = /rgb\((\d+) (\d+) (\d+)\)/.exec(color)?.slice(1);
  if (!channels) throw new Error(`Unsupported color ${color}`);
  const [red = 0, green = 0, blue = 0] = channels.map((channel) => {
    const value = Number(channel) / 255;
    return value <= 0.039_28 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrast = (theme: Theme, foreground: string, background: string) => {
  const [lighter, darker] = [
    luminance(theme[`color-${foreground}`] ?? ""),
    luminance(theme[`color-${background}`] ?? ""),
  ].toSorted((a, b) => b - a);
  return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05);
};

// Text needs 4.5:1 (WCAG 1.4.3); control boundaries and focus rings need 3:1 (WCAG 1.4.11).
const pairs = [
  ["foreground", "surface", 4.5],
  ["foreground", "surface-primary", 4.5],
  ["muted-foreground", "surface", 4.5],
  ["muted-foreground", "surface-primary", 4.5],
  ["muted-foreground", "muted", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["primary", "surface-primary", 4.5],
  ["success-foreground", "success", 4.5],
  ["success", "surface-primary", 4.5],
  ["destructive-foreground", "destructive", 4.5],
  ["destructive", "surface-primary", 4.5],
  ["warning-foreground", "warning", 4.5],
  ["warning-dark", "surface-primary", 4.5],
  ["input", "surface", 3],
  ["input", "surface-primary", 3],
  ["ring", "surface", 3],
] as const;

describe.each([
  ["light", lightTheme],
  ["dark", darkTheme],
] as const)("%s theme contrast", (_, theme) => {
  it.each(pairs)("%s on %s reaches %d:1", (foreground, background, minimum) => {
    expect(contrast(theme, foreground, background)).toBeGreaterThanOrEqual(
      minimum,
    );
  });
});
