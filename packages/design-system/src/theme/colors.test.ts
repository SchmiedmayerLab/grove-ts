//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  colorDifference,
  contrastRatio,
  parseRgb,
  resolveColor,
  toHex,
} from "./colors";
import { lightTheme } from "./light";

const theme = {
  ...lightTheme,
  "color-page": "rgb(255 255 255)",
  "color-foreground": "rgb(0 0 0)",
  "color-brand-solid": "rgb(0 0 255)",
  "color-brand-subtle":
    "color-mix(in oklab, var(--color-brand-solid) 50%, var(--color-page))",
};

describe("color helpers", () => {
  it("parses theme token values", () => {
    expect(parseRgb("rgb(250 250 249)")).toEqual([250, 250, 249]);
  });

  it("rejects values it cannot measure", () => {
    expect(() => parseRgb("oklch(0.5 0.1 150)")).toThrow(
      'Expected an opaque "rgb(r g b)" color',
    );
  });

  it("formats a color as hex", () => {
    expect(toHex([250, 9.6, 0])).toBe("#fa0a00");
  });

  // Reference values from the WCAG 2.2 definition of the contrast ratio.
  it.each([
    [[0, 0, 0], [255, 255, 255], 21],
    [[255, 255, 255], [255, 255, 255], 1],
    [[118, 118, 118], [255, 255, 255], 4.54],
    [[119, 119, 119], [255, 255, 255], 4.48],
    [[0, 0, 255], [255, 255, 255], 8.59],
  ] as const)("measures the contrast of %j and %j", (first, second, ratio) => {
    expect(contrastRatio(first, second)).toBeCloseTo(ratio, 2);
    expect(contrastRatio(second, first)).toBeCloseTo(ratio, 2);
  });

  it("resolves an opaque token", () => {
    expect(resolveColor(theme, ["brand-solid"])).toEqual([0, 0, 255]);
  });

  it("mixes colors in Oklab like the browser", () => {
    const mixed = resolveColor(theme, ["brand-subtle"]);

    // Measured in Chromium for the same mix.
    expect(mixed.map((channel) => Math.round(channel))).toEqual([
      116, 163, 255,
    ]);
  });

  it("composites translucent layers over the layers below", () => {
    expect(resolveColor(theme, ["foreground/50", "page"])).toEqual([
      127.5, 127.5, 127.5,
    ]);
    expect(
      resolveColor(theme, ["foreground/50", "foreground/10", "page"]),
    ).toEqual([114.75, 114.75, 114.75]);
  });

  it("rejects unknown tokens, a translucent bottom layer and no layers", () => {
    expect(() => resolveColor(theme, ["unknown"])).toThrow(
      'The theme has no "color-unknown" token.',
    );
    expect(() => resolveColor(theme, ["foreground/10"])).toThrow(
      'The bottom layer "foreground/10" has to be opaque.',
    );
    expect(() => resolveColor(theme, [])).toThrow(
      "Expected one layer or more.",
    );
  });

  it("measures no difference between equal colors and a large one between opposites", () => {
    expect(colorDifference([20, 83, 45], [20, 83, 45])).toBe(0);
    expect(colorDifference([0, 0, 0], [255, 255, 255])).toBeCloseTo(1, 2);
  });
});
