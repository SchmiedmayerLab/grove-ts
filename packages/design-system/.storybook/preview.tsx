//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
import type { Preview } from "@storybook/react";
import { type ReactNode, useState } from "react";
import "./storybook.css";
import { TestProviders } from "../src/tests/helpers";
import type { ColorScheme } from "../src/theme/utils";

const colorSchemes: ColorScheme[] = ["light", "dark", "system"];

const isColorScheme = (value: unknown): value is ColorScheme =>
  colorSchemes.some((colorScheme) => colorScheme === value);

interface StoryProvidersProps {
  children: ReactNode;
  colorScheme: ColorScheme;
}

/**
 * Applies the color scheme to the whole canvas of a story.
 */
const CanvasProviders = ({ children, colorScheme }: StoryProvidersProps) => (
  <TestProviders colorScheme={colorScheme}>{children}</TestProviders>
);

/**
 * Applies the color scheme to the story only, because a docs page renders several stories next to each other.
 */
const DocsProviders = ({ children, colorScheme }: StoryProvidersProps) => {
  const [root, setRoot] = useState<HTMLElement | null>(null);
  return (
    <TestProviders colorScheme={colorScheme} root={root}>
      <div ref={setRoot} className="bg-surface rounded-md p-4">
        {children}
      </div>
    </TestProviders>
  );
};

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  tags: ["autodocs"],
  globalTypes: {
    colorScheme: {
      description: "Color scheme of the GroveProvider around every story",
      toolbar: {
        title: "Color scheme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
          { value: "system", title: "System" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    colorScheme: "light",
  },
  decorators: [
    (Story, { globals, viewMode }) => {
      const colorScheme = isColorScheme(globals.colorScheme)
        ? globals.colorScheme
        : "light";
      // Light stays the provider default, which sets no theme, like applications that set no color scheme.
      if (colorScheme === "light") {
        return (
          <TestProviders>
            <Story />
          </TestProviders>
        );
      }
      const Providers = viewMode === "docs" ? DocsProviders : CanvasProviders;
      return (
        <Providers colorScheme={colorScheme}>
          <Story />
        </Providers>
      );
    },
  ],
};

export default preview;
