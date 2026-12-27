//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { type ReactNode, useState } from "react";
import { GroveProvider, type GroveContextRouter } from "@/GroveProvider";
import { contrastRatio, resolveColor, toHex } from "@/theme/colors";
import { darkTheme } from "@/theme/dark";
import { lightTheme } from "@/theme/light";
import type { ResolvedColorScheme } from "@/theme/utils";

const router: GroveContextRouter = {
  Link: (props) => <a {...props} />,
};

const themes = { light: lightTheme, dark: darkTheme };

// Both lists come from the theme, so a new token shows up without a change here.
const tokens = Object.keys(lightTheme).map((name) =>
  name.replace(/^color-/, ""),
);
const roles = tokens
  .filter((token) => token.endsWith("-on-solid"))
  .map((token) => token.replace(/-on-solid$/, ""));
const isRoleToken = (token: string) =>
  roles.some((role) => token.startsWith(`${role}-`));
const slots = [
  ...new Set(
    tokens.filter(isRoleToken).map((token) => token.replace(/^[a-z]+-/, "")),
  ),
];

const tokenUses: Record<string, string> = {
  page: "Page, dialogs and sheets",
  sunken: "Areas behind the content",
  raised: "Cards, tables and form controls",
  overlay: "Popovers, menus and tooltips",
  "overlay-highlight": "Focused item of a menu",
  foreground: "Text",
  "foreground-muted": "Secondary text",
  line: "Decorative separators and borders",
  control: "Outlines of checkboxes and radios",
  focus: "Focus rings and selected text",
};

interface TokenProps {
  colorScheme: ResolvedColorScheme;
  token: string;
}

const TokenValue = ({ colorScheme, token }: TokenProps) => (
  <span className="text-foreground-muted font-mono text-xs">
    {toHex(resolveColor(themes[colorScheme], [token]))}
  </span>
);

/**
 * Contrast of a text color, which has to be 4.5:1 or more.
 */
const TokenContrast = ({
  colorScheme,
  token,
  background,
}: TokenProps & { background: string }) => (
  <span className="text-foreground-muted font-mono text-xs">
    {contrastRatio(
      resolveColor(themes[colorScheme], [token]),
      resolveColor(themes[colorScheme], [background]),
    ).toFixed(1)}
    :1
  </span>
);

interface RoleSlotProps {
  colorScheme: ResolvedColorScheme;
  role: string;
  slot: string;
}

/**
 * Shows a slot the way components use it: text colors as text, the border as an outline, and the others as a fill.
 */
const RoleSlot = ({ colorScheme, role, slot }: RoleSlotProps) => {
  const token = `${role}-${slot}`;
  const color = `var(--color-${token})`;
  const isText = slot === "text" || slot === "on-solid";
  const background = slot === "on-solid" ? `${role}-solid` : `${role}-subtle`;
  const getStyle = () => {
    if (isText) return { color, backgroundColor: `var(--color-${background})` };
    if (slot === "border") return { border: `2px solid ${color}` };
    return { backgroundColor: color };
  };
  return (
    <div className="flex flex-col gap-1">
      <div
        className="flex h-10 items-center justify-center rounded-md font-semibold"
        style={getStyle()}
      >
        {isText && "Aa"}
      </div>
      <TokenValue colorScheme={colorScheme} token={token} />
      {isText && (
        <TokenContrast
          colorScheme={colorScheme}
          token={token}
          background={background}
        />
      )}
    </div>
  );
};

interface SectionProps {
  title: string;
  description: string;
  children: ReactNode;
}

const Section = ({ title, description, children }: SectionProps) => (
  <section className="flex flex-col gap-3">
    <h3 className="font-medium">{title}</h3>
    <p className="text-foreground-muted text-sm">{description}</p>
    {children}
  </section>
);

const Panel = ({ colorScheme }: { colorScheme: ResolvedColorScheme }) => {
  const [root, setRoot] = useState<HTMLElement | null>(null);
  return (
    <GroveProvider router={router} colorScheme={colorScheme} root={root}>
      <div
        ref={setRoot}
        className="bg-page text-foreground flex flex-1 flex-col gap-8 p-8"
      >
        <h2 className="text-lg font-semibold capitalize">{colorScheme}</h2>
        <Section
          title="Surfaces, text and lines"
          description="The colors without a meaning of their own."
        >
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4">
            {tokens
              .filter((token) => !isRoleToken(token))
              .map((token) => (
                <li key={token} className="flex items-center gap-3">
                  <div
                    className="border-line size-12 shrink-0 rounded-md border"
                    style={{ backgroundColor: `var(--color-${token})` }}
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{token}</span>
                    <TokenValue colorScheme={colorScheme} token={token} />
                    <span className="text-foreground-muted text-xs">
                      {tokenUses[token]}
                    </span>
                  </div>
                </li>
              ))}
          </ul>
        </Section>
        <Section
          title="Roles"
          description="The name of a token is the role and the slot, such as danger-solid. The numbers below text are its contrast."
        >
          <div className="bg-raised border-line overflow-x-auto rounded-lg border p-4">
            <table className="w-full min-w-180 table-fixed border-separate border-spacing-2 text-left text-sm">
              <thead>
                <tr>
                  <th scope="col" className="w-18 font-medium">
                    Role
                  </th>
                  {slots.map((slot) => (
                    <th key={slot} scope="col" className="font-medium">
                      {slot}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {roles.map((role) => (
                  <tr key={role} className="align-top">
                    <th scope="row" className="pt-2.5 font-medium">
                      {role}
                    </th>
                    {slots.map((slot) => (
                      <td key={slot}>
                        <RoleSlot
                          colorScheme={colorScheme}
                          role={role}
                          slot={slot}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      </div>
    </GroveProvider>
  );
};

interface ColorTokensProps {
  colorSchemes: ResolvedColorScheme[];
}

/**
 * Every color token of the default themes.
 */
const ColorTokens = ({ colorSchemes }: ColorTokensProps) => (
  <div className="flex min-h-screen flex-col 2xl:flex-row">
    {colorSchemes.map((colorScheme) => (
      <Panel key={colorScheme} colorScheme={colorScheme} />
    ))}
  </div>
);

const meta = {
  title: "Examples/Color Tokens",
  component: ColorTokens,
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
  },
} satisfies Meta<typeof ColorTokens>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SideBySide: Story = {
  args: {
    colorSchemes: ["light", "dark"],
  },
};

// The `globals` of a story fix its color scheme and disable the toolbar item.
export const Light: Story = {
  args: {
    colorSchemes: ["light"],
  },
  globals: {
    colorScheme: "light",
  },
};

export const Dark: Story = {
  args: {
    colorSchemes: ["dark"],
  },
  globals: {
    colorScheme: "dark",
  },
};
