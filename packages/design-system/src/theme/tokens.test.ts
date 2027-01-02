//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import colors from "tailwindcss/colors";

const sourceDirectory = path.resolve(import.meta.dirname, "..");
// Another test keeps the theme tokens in tailwind.css equal to the light theme.
const tokens = new Set(
  [
    ...readFileSync(
      path.join(sourceDirectory, "tailwind.css"),
      "utf8",
    ).matchAll(/^ +--(color-[a-z-]+):/gm),
  ].map((match) => match[1] ?? ""),
);

const files = readdirSync(sourceDirectory, {
  recursive: true,
  encoding: "utf8",
})
  .filter((file) => /\.(tsx?|css)$/.test(file))
  .filter((file) => !file.startsWith("theme/") && !file.includes(".test."));

// The names of other design systems are easy to paste by habit, and mean nothing here.
const foreignFamilies =
  "surface|primary|secondary|muted|accent|destructive|card|popover|inverted|input|ring";
const families = [
  ...new Set([...tokens].map((token) => token.split("-")[1])),
  foreignFamilies,
];
const utilities =
  "bg|text|border(?:-[xytrbles])?|ring|ring-offset|outline|fill|stroke|from|via|to|divide|decoration|caret|shadow|accent|placeholder";

const references = new RegExp(
  [
    String.raw`--(color-[a-z][a-z-]*[a-z])(?![\w-])`,
    String.raw`(?<![\w-])(?:${utilities})-((?:${families.join("|")})(?:-[a-z]+)*)(?![\w-])`,
  ].join("|"),
  "g",
);

// `inherit`, `current` and `transparent` follow the theme, unlike the rest of the palette.
const palette = Object.keys(colors)
  .filter((color) => !["inherit", "current", "transparent"].includes(color))
  .join("|");
const paletteReferences = new RegExp(
  String.raw`(?:--color|(?<![\w-])(?:${utilities}))-(?:${palette})(?:-\d+)?(?:/\d+)?(?![\w-])`,
  "g",
);
// The overlay behind dialogs and sheets dims the page in both themes.
const allowedPaletteReferences = new Set(["bg-black/20"]);

/**
 * Tailwind emits nothing for a color that it does not know, and the browser ignores an unknown variable.
 * A misspelled or renamed token therefore only shows as a transparent or black element.
 */
describe("color tokens in the source", () => {
  it("all exist in the theme", () => {
    const unknown = files.flatMap((file) => {
      const source = readFileSync(path.join(sourceDirectory, file), "utf8");
      return [...source.matchAll(references)]
        .map(([, variable, utility]) => variable ?? `color-${utility}`)
        .filter((token) => !tokens.has(token))
        .map((token) => `${file}: ${token}`);
    });

    expect(unknown).toEqual([]);
  });

  it("are used instead of the Tailwind palette, which ignores the theme", () => {
    const paletteColors = files
      .filter((file) => !file.includes(".stories."))
      .flatMap((file) => {
        const source = readFileSync(path.join(sourceDirectory, file), "utf8");
        // Examples in comments may show the colors of an application.
        const code = source.replaceAll(/^ *(?:\*|\/\/).*$/gm, "");
        return [...code.matchAll(paletteReferences)]
          .map(([reference]) => reference)
          .filter((reference) => !allowedPaletteReferences.has(reference))
          .map((reference) => `${file}: ${reference}`);
      });

    expect(paletteColors).toEqual([]);
  });
});
