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

type Channels = readonly [number, number, number];

const channelsOf = (theme: Theme, token: string): Channels => {
  const channels = /rgb\((\d+) (\d+) (\d+)\)/
    .exec(theme[`color-${token}`] ?? "")
    ?.slice(1)
    .map(Number);
  if (channels?.length !== 3) throw new Error(`Unsupported token ${token}`);
  return channels as unknown as Channels;
};

/**
 * Resolves a token, a token with an opacity such as `primary/10`, or a hovered fill such as `primary:hover`, over a background token.
 * Tailwind renders `bg-primary/10` as `color-mix(in oklab, var(--color-primary) 10%, transparent)`.
 * Mixing with transparent keeps the color and only sets its alpha,
 * and the browser composites that alpha over the background in sRGB.
 */
const resolve = (theme: Theme, token: string, background: string): Channels => {
  if (token.endsWith(":hover")) {
    // `hover-darken` composites 12 percent black over the fill.
    return resolve(theme, token.replace(":hover", ""), background).map(
      (channel) => channel * 0.88,
    ) as unknown as Channels;
  }
  const [name = "", percent] = token.split("/");
  const color = channelsOf(theme, name);
  if (percent === undefined) return color;
  const alpha = Number(percent) / 100;
  const base = channelsOf(theme, background);
  return color.map(
    (channel, index) => alpha * channel + (1 - alpha) * (base[index] ?? 0),
  ) as unknown as Channels;
};

/** Relative luminance as defined by WCAG 2.2. */
const luminance = (channels: Channels) => {
  const [red = 0, green = 0, blue = 0] = channels.map((channel) => {
    const value = channel / 255;
    return value <= 0.040_45 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrast = (
  theme: Theme,
  foreground: string,
  fill: string,
  background: string,
) => {
  const [lighter = 0, darker = 0] = [
    luminance(resolve(theme, foreground, background)),
    luminance(resolve(theme, fill, background)),
  ].toSorted((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

const text = 4.5;
const boundary = 3;
const surfaces = ["surface", "surface-primary", "muted", "accent"] as const;

// [foreground, fill, minimum]; fills with an opacity are composited over each surface they appear on.
// Text needs 4.5:1 (WCAG 1.4.3); control boundaries and focus rings need 3:1 (WCAG 1.4.11).
const pairs: Array<readonly [string, string, number]> = [
  ["foreground", "surface", text],
  ["foreground", "surface-primary", text],
  ["muted-foreground", "surface", text],
  ["muted-foreground", "surface-primary", text],
  ["muted-foreground", "muted", text],
  ["muted-foreground", "accent", text],
  ["primary-foreground", "primary", text],
  ["primary-foreground", "primary:hover", text],
  ["success-foreground", "success", text],
  ["success-foreground", "success:hover", text],
  ["destructive-foreground", "destructive", text],
  ["destructive-foreground", "destructive:hover", text],
  ["warning-foreground", "warning", text],
  ["primary", "surface-primary", text],
  ["primary", "muted", text],
  ["primary", "accent", text],
  ["primary", "primary/10", text],
  ["primary", "primary/15", text],
  ["primary", "accent/50", text],
  ["success", "surface-primary", text],
  ["success", "success/10", text],
  ["destructive", "surface-primary", text],
  ["destructive", "destructive/10", text],
  ["warning-dark", "surface-primary", text],
  ["warning-dark", "warning/10", text],
  ["input", "surface", boundary],
  ["input", "surface-primary", boundary],
  ["input", "muted", boundary],
  ["input", "accent", boundary],
  ["ring", "surface", boundary],
];

describe.each([
  ["light", lightTheme],
  ["dark", darkTheme],
] as const)("%s theme contrast", (_, theme) => {
  describe.each(surfaces)("over %s", (background) => {
    it.each(pairs)("%s on %s reaches %d:1", (foreground, fill, minimum) => {
      expect(
        contrast(theme, foreground, fill, background),
      ).toBeGreaterThanOrEqual(minimum);
    });
  });
});
