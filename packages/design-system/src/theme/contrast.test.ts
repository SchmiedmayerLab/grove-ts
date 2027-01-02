//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  type ColorExpression,
  colorDifference,
  contrastRatio,
  resolveColor,
} from "./colors";
import { darkTheme } from "./dark";
import { lightTheme } from "./light";
import type { Theme } from "./utils";

/**
 * A color the components paint on top of other colors.
 * Colors use the names of the Tailwind classes, so `foreground/60` is what `text-foreground/60` paints.
 */
interface Pair {
  foreground: ColorExpression;
  /**
   * Layers behind the foreground, from the top to the bottom.
   */
  background: ColorExpression[];
  /**
   * Components that render the pair.
   */
  usedBy: string;
}

/**
 * Opaque backgrounds that components are placed on: the page, `sunken` side panels, Card and form controls (`raised`), and Popover, menus and Tooltip (`overlay`).
 */
const surfaces = ["page", "sunken", "raised", "overlay"] as const;

const roles = [
  "neutral",
  "brand",
  "danger",
  "success",
  "warning",
  "info",
] as const;

/**
 * Repeats a pair for every surface, below optional translucent layers.
 */
const onSurfaces = (
  foreground: ColorExpression,
  usedBy: string,
  layers: ColorExpression[] = [],
): Pair[] =>
  surfaces.map((surface) => ({
    foreground,
    background: [...layers, surface],
    usedBy,
  }));

/**
 * Text and icons that carry text meaning.
 * WCAG 2.2 success criterion 1.4.3 asks for 4.5:1.
 */
const textPairs: Pair[] = [
  ...roles.flatMap((role) => [
    {
      foreground: `${role}-on-solid`,
      background: [`${role}-solid`],
      usedBy: "filled Button and Badge",
    },
    {
      foreground: `${role}-text`,
      background: [`${role}-subtle`],
      usedBy: "subtle Badge, active menu item",
    },
    ...onSurfaces(`${role}-text`, "colored text, focus ring of the role"),
  ]),
  ...onSurfaces("foreground", "body text"),
  ...onSurfaces("foreground", "selected text", ["focus/25"]),
  ...onSurfaces("foreground/60", "inactive DashboardLayout menu item"),
  ...onSurfaces("foreground/70", "read Notification title and message"),
  ...onSurfaces("foreground-muted", "descriptions, placeholders, Table head"),
  {
    foreground: "foreground-muted",
    background: ["neutral-subtle"],
    usedBy: "NotFound and PageTitle icons",
  },
  {
    foreground: "foreground-muted",
    background: ["overlay-highlight"],
    usedBy: "shortcut and icon of the focused menu item",
  },
];

/**
 * Boundaries and state indicators of controls, graphical objects that carry meaning, and focus rings.
 * WCAG 2.2 success criterion 1.4.11 asks for 3:1 against the adjacent colors.
 */
const nonTextPairs: Pair[] = [
  ...onSurfaces("control", "outline of Checkbox and Radio"),
  ...onSurfaces(
    "neutral-border",
    "outline of text fields and Button, unchecked Switch, track of Slider",
  ),
  {
    foreground: "raised",
    background: ["neutral-solid"],
    usedBy: "thumb of the checked Switch",
  },
  ...onSurfaces("neutral-solid", "checked Checkbox, Radio and Switch"),
  ...onSurfaces("foreground/50", "Select chevron, Command search icon"),
  ...onSurfaces("focus", "focus ring"),
  ...onSurfaces("brand-solid", "brand Progress and StatusDot"),
  ...onSurfaces("brand-text", "active Tabs underline"),
  ...onSurfaces("foreground-muted", "neutral StatusDot"),
  ...onSurfaces("success-solid", "success StatusDot"),
  ...onSurfaces("warning-solid", "warning StatusDot"),
  ...onSurfaces("danger-solid", "danger StatusDot"),
  ...onSurfaces("info-solid", "info StatusDot"),
];

/**
 * Text pairs that stay below their minimum on purpose.
 */
const acceptedTextPairs = [
  // A darker gray would make placeholders and headings as strong as the content on the page and on cards.
  { theme: "light", foreground: "foreground-muted", background: "sunken" },
  {
    theme: "light",
    foreground: "foreground-muted",
    background: "neutral-subtle",
  },
  {
    theme: "light",
    foreground: "foreground-muted",
    background: "overlay-highlight",
  },
];

/**
 * Pairs that stay below their minimum on purpose, because the color is not the only sign of their meaning.
 */
const acceptedPairs = [
  {
    theme: "dark",
    foreground: "brand-solid",
    reason:
      "Cardinal stays recognizable, and Progress and StatusDot have a text alternative.",
  },
  {
    theme: "light",
    foreground: "warning-solid",
    reason: "A yellow with 3:1 on white looks brown.",
  },
  ...["light", "dark"].map((theme) => ({
    theme,
    foreground: "neutral-border",
    reason:
      "A label and the fill also mark a field, the position of the thumb a Switch or Slider, and 3:1 is too loud in a whole form.",
  })),
];

/**
 * Status colors that StatusDot and Badge show next to each other with different meanings.
 */
const statusColors = [
  "neutral-solid",
  "success-solid",
  "warning-solid",
  "danger-solid",
  "info-solid",
  "foreground-muted",
] as const;

/**
 * Smallest Oklab distance between two status colors, so that they do not look alike in a StatusDot.
 */
const minimumStatusColorDifference = 0.12;

const describePair = ({ foreground, background, usedBy }: Pair) =>
  `${foreground} on ${background.join(" over ")} (${usedBy})`;

const measure = (theme: Theme, { foreground, background }: Pair) => {
  const backgroundColor = resolveColor(theme, background);
  const foregroundColor = resolveColor(theme, [foreground, ...background]);
  return contrastRatio(foregroundColor, backgroundColor);
};

describe.each([
  ["light", lightTheme],
  ["dark", darkTheme],
])("%s theme contrast", (name, theme) => {
  const isAccepted = (pair: Pair) =>
    acceptedPairs.some(
      (accepted) =>
        accepted.theme === name && accepted.foreground === pair.foreground,
    );
  const isAcceptedText = (pair: Pair) =>
    acceptedTextPairs.some(
      (accepted) =>
        accepted.theme === name &&
        accepted.foreground === pair.foreground &&
        accepted.background === pair.background.join(" over "),
    );
  const describePairs = (pairs: Pair[]) =>
    pairs.map((pair) => [describePair(pair), pair] as const);

  it.each(describePairs(textPairs.filter((pair) => !isAcceptedText(pair))))(
    "shows text with 4.5:1 or more: %s",
    (_description, pair) => {
      expect(measure(theme, pair)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(describePairs(nonTextPairs.filter((pair) => !isAccepted(pair))))(
    "shows controls, graphics and focus rings with 3:1 or more: %s",
    (_description, pair) => {
      expect(measure(theme, pair)).toBeGreaterThanOrEqual(3);
    },
  );

  it("lists only accepted text pairs between 4:1 and 4.5:1", () => {
    for (const pair of textPairs.filter(isAcceptedText)) {
      expect(measure(theme, pair)).toBeGreaterThanOrEqual(4);
      expect(measure(theme, pair)).toBeLessThan(4.5);
    }
  });

  it("lists only accepted pairs that are below 3:1", () => {
    for (const accepted of acceptedPairs.filter((it) => it.theme === name)) {
      const ratios = nonTextPairs
        .filter((pair) => pair.foreground === accepted.foreground)
        .map((pair) => measure(theme, pair));
      expect(Math.min(...ratios)).toBeLessThan(3);
    }
  });
});

describe.each([
  ["light", lightTheme],
  ["dark", darkTheme],
])("%s theme status colors", (_name, theme) => {
  const statusColorPairs = statusColors.flatMap((first, index) =>
    statusColors.slice(index + 1).map((second) => [first, second] as const),
  );

  it.each(statusColorPairs)("keeps %s and %s apart", (first, second) => {
    const difference = colorDifference(
      resolveColor(theme, [first]),
      resolveColor(theme, [second]),
    );

    expect(difference).toBeGreaterThanOrEqual(minimumStatusColorDifference);
  });
});
