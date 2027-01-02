//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Theme } from "./utils";

/**
 * Red, green and blue channels from 0 to 255.
 */
export type Rgb = readonly [number, number, number];

/**
 * A theme color the way Tailwind classes name it: a token without the `color-` prefix and an optional opacity in percent.
 *
 * @example "foreground-muted"
 * @example "foreground/60"
 */
// eslint-disable-next-line sonarjs/redundant-type-aliases -- The semantic alias documents the syntax of color expressions.
export type ColorExpression = string;

/**
 * Parses an opaque color such as `rgb(250 250 249)`.
 */
export const parseRgb = (value: string): Rgb => {
  const channels = /^rgb\((\d+) (\d+) (\d+)\)$/.exec(value);
  if (!channels) {
    throw new Error(`Expected an opaque "rgb(r g b)" color, got "${value}".`);
  }
  return [Number(channels[1]), Number(channels[2]), Number(channels[3])];
};

/**
 * Formats a color as hex, such as `#fafaf9`.
 */
export const toHex = (color: Rgb) =>
  `#${color
    .map((channel) => Math.round(channel).toString(16).padStart(2, "0"))
    .join("")}`;

const mapChannels = (
  color: Rgb,
  map: (channel: number, index: number) => number,
) => [map(color[0], 0), map(color[1], 1), map(color[2], 2)] as const;

const linearize = (channel: number) => {
  const value = channel / 255;
  return value <= 0.040_45 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

/**
 * Converts a color to the Oklab color space, in which equal distances look about equally different.
 */
const toOklab = (color: Rgb) => {
  const [red, green, blue] = mapChannels(color, linearize);
  const long = Math.cbrt(
    0.412_221_470_8 * red + 0.536_332_536_3 * green + 0.051_445_992_9 * blue,
  );
  const medium = Math.cbrt(
    0.211_903_498_2 * red + 0.680_699_545_1 * green + 0.107_396_956_6 * blue,
  );
  const short = Math.cbrt(
    0.088_302_461_9 * red + 0.281_718_837_6 * green + 0.629_978_700_5 * blue,
  );
  return [
    0.210_454_255_3 * long + 0.793_617_785 * medium - 0.004_072_046_8 * short,
    1.977_998_495_1 * long - 2.428_592_205 * medium + 0.450_593_709_9 * short,
    0.025_904_037_1 * long + 0.782_771_766_2 * medium - 0.808_675_766 * short,
  ] as const;
};

const delinearize = (value: number) => {
  const clamped = Math.min(Math.max(value, 0), 1);
  return (
    255 *
    (clamped <= 0.003_130_8
      ? clamped * 12.92
      : 1.055 * clamped ** (1 / 2.4) - 0.055)
  );
};

const fromOklab = (color: Rgb): Rgb => {
  const [lightness, a, b] = color;
  const long = (lightness + 0.396_337_777_4 * a + 0.215_803_757_3 * b) ** 3;
  const medium = (lightness - 0.105_561_345_8 * a - 0.063_854_172_8 * b) ** 3;
  const short = (lightness - 0.089_484_177_5 * a - 1.291_485_548 * b) ** 3;
  return [
    delinearize(
      4.076_741_662_1 * long -
        3.307_711_591_3 * medium +
        0.230_969_929_2 * short,
    ),
    delinearize(
      -1.268_438_004_6 * long +
        2.609_757_401_1 * medium -
        0.341_319_396_5 * short,
    ),
    delinearize(
      -0.004_196_086_3 * long -
        0.703_418_614_7 * medium +
        1.707_614_700_9 * short,
    ),
  ];
};

/**
 * Resolves a token to the color that the browser computes, including the colors that are mixed from other tokens.
 */
const resolveToken = (theme: Theme, token: string): Rgb => {
  if (token === "black") return [0, 0, 0];
  const value = theme[token];
  if (value === undefined)
    throw new Error(`The theme has no "${token}" token.`);
  const mix =
    /^color-mix\(in oklab, var\(--([\w-]+)\) (\d+)%, (?:var\(--)?([\w-]+)\)?\)$/.exec(
      value,
    );
  if (!mix) return parseRgb(value);
  const first = toOklab(resolveToken(theme, mix[1] ?? ""));
  const second = toOklab(resolveToken(theme, mix[3] ?? ""));
  const share = Number(mix[2]) / 100;
  return fromOklab(
    mapChannels(
      first,
      (channel, index) => channel * share + (second[index] ?? 0) * (1 - share),
    ),
  );
};

/**
 * Paints a color with the given opacity over an opaque backdrop, like the browser composites `bg-foreground/10`.
 */
const composite = (color: Rgb, opacity: number, backdrop: Rgb): Rgb =>
  mapChannels(
    color,
    (channel, index) =>
      channel * opacity + (backdrop[index] ?? 0) * (1 - opacity),
  );

const resolveExpression = (theme: Theme, expression: ColorExpression) => {
  const [token = "", percent] = expression.split("/");
  return {
    color: resolveToken(theme, `color-${token}`),
    opacity: Number(percent ?? 100) / 100,
  };
};

/**
 * Resolves layers of theme colors to the color the user sees.
 * The layers are listed from the top to the bottom, and the bottom layer has to be opaque.
 *
 * @example
 * // The track of Progress inside a card
 * resolveColor(lightTheme, ["foreground/10", "raised"]);
 */
export const resolveColor = (
  theme: Theme,
  layers: readonly ColorExpression[],
): Rgb => {
  let resolved: Rgb | undefined;
  for (const layer of layers.toReversed()) {
    const { color, opacity } = resolveExpression(theme, layer);
    if (resolved === undefined) {
      if (opacity !== 1) {
        throw new Error(`The bottom layer "${layer}" has to be opaque.`);
      }
      resolved = color;
    } else {
      resolved = composite(color, opacity, resolved);
    }
  }
  if (resolved === undefined) throw new Error("Expected one layer or more.");
  return resolved;
};

/**
 * Relative luminance as defined by WCAG 2.2.
 */
const relativeLuminance = (color: Rgb) => {
  const [red, green, blue] = mapChannels(color, linearize);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

/**
 * Contrast ratio between two opaque colors as defined by WCAG 2.2, from 1 to 21.
 */
export const contrastRatio = (first: Rgb, second: Rgb) => {
  const luminances = [relativeLuminance(first), relativeLuminance(second)];
  const lighter = Math.max(...luminances);
  const darker = Math.min(...luminances);
  return (lighter + 0.05) / (darker + 0.05);
};

/**
 * Perceived difference between two colors: the Euclidean distance in Oklab.
 * About 0.02 is a just noticeable difference between two large patches next to each other.
 */
export const colorDifference = (first: Rgb, second: Rgb) => {
  const [firstLab, secondLab] = [toOklab(first), toOklab(second)];
  return Math.hypot(
    firstLab[0] - secondLab[0],
    firstLab[1] - secondLab[1],
    firstLab[2] - secondLab[2],
  );
};
