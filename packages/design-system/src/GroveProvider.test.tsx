//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { act, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { Dialog, DialogContent, DialogTitle } from "@/components/Dialog";
import { darkTheme } from "@/theme/dark";
import { lightTheme } from "@/theme/light";
import { GroveProvider } from "./GroveProvider";

const router = {
  Link: (props: ComponentProps<"a">) => <a {...props} />,
};

const createMediaQueryList = (matches: boolean) => ({
  matches,
  media: "(prefers-color-scheme: dark)",
  onchange: null,
  addEventListener: vi.fn<(type: string, listener: () => void) => void>(),
  removeEventListener: vi.fn(),
  addListener: vi.fn(),
  removeListener: vi.fn(),
  dispatchEvent: vi.fn(),
});

describe("GroveProvider themes", () => {
  beforeEach(() => {
    const mediaQueryList = createMediaQueryList(false);
    window.matchMedia = vi.fn(() => mediaQueryList);
  });

  it("preserves the existing wrapper-free light default", () => {
    const { container } = render(
      <GroveProvider router={router}>
        <main>Application</main>
      </GroveProvider>,
    );

    expect(container.querySelector("[data-grove-color-scheme]")).toBeNull();
    expect(container.firstElementChild).toHaveTextContent("Application");
  });

  it.each([
    ["light", lightTheme],
    ["dark", darkTheme],
  ] as const)("applies the %s theme", (colorScheme, theme) => {
    const { container } = render(
      <GroveProvider router={router} colorScheme={colorScheme}>
        <main>Application</main>
      </GroveProvider>,
    );

    const themeBoundary = container.querySelector<HTMLElement>(
      "[data-grove-color-scheme]",
    );
    expect(themeBoundary).toHaveAttribute(
      "data-grove-color-scheme",
      colorScheme,
    );
    expect(themeBoundary).toHaveAttribute(
      "data-grove-color-scheme-preference",
      colorScheme,
    );
    expect(themeBoundary?.style.getPropertyValue("--color-surface")).toBe(
      theme["color-surface"],
    );
    expect(themeBoundary?.style.colorScheme).toBe(colorScheme);
    expect(themeBoundary?.style.color).toBe("var(--color-foreground)");
    expect(themeBoundary?.style.display).toBe("contents");
  });

  it("follows changes to the system color scheme", () => {
    const mediaQueryList = createMediaQueryList(true);
    window.matchMedia = vi.fn(() => mediaQueryList);
    const { container } = render(
      <GroveProvider router={router} colorScheme="system">
        <main>Application</main>
      </GroveProvider>,
    );
    const themeBoundary = container.querySelector<HTMLElement>(
      "[data-grove-color-scheme]",
    );

    expect(themeBoundary).toHaveAttribute("data-grove-color-scheme", "dark");
    expect(themeBoundary).toHaveAttribute(
      "data-grove-color-scheme-preference",
      "system",
    );

    act(() => {
      mediaQueryList.matches = false;
      const listener = mediaQueryList.addEventListener.mock.calls[0]?.[1];
      if (!listener) throw new Error("Missing color-scheme listener.");
      listener();
    });

    expect(themeBoundary).toHaveAttribute("data-grove-color-scheme", "light");
    expect(themeBoundary?.style.getPropertyValue("--color-surface")).toBe(
      lightTheme["color-surface"],
    );
  });

  it("accepts custom tokens for either color scheme", () => {
    const customDarkTheme = {
      ...darkTheme,
      "color-primary": "rgb(125 211 252)",
    };
    const { container } = render(
      <GroveProvider
        router={router}
        colorScheme="dark"
        themes={{ dark: customDarkTheme }}
      >
        <main>Application</main>
      </GroveProvider>,
    );
    const themeBoundary = container.querySelector<HTMLElement>(
      "[data-grove-color-scheme]",
    );

    expect(themeBoundary?.style.getPropertyValue("--color-primary")).toBe(
      customDarkTheme["color-primary"],
    );
  });
});

const OpenDialog = ({ title }: { title: string }) => (
  <Dialog open>
    <DialogContent aria-describedby={undefined}>
      <DialogTitle>{title}</DialogTitle>
    </DialogContent>
  </Dialog>
);

const portalContainerOf = (title: string) =>
  screen
    // A second modal dialog hides the first from the accessibility tree.
    .getByRole("dialog", { name: title, hidden: true })
    .closest<HTMLElement>("[data-grove-portal-container]");

describe("GroveProvider portal container", () => {
  beforeEach(() => {
    const mediaQueryList = createMediaQueryList(false);
    window.matchMedia = vi.fn(() => mediaQueryList);
  });

  it("renders portaled content in a themed container on the body", () => {
    render(
      <GroveProvider router={router} colorScheme="dark">
        <OpenDialog title="Dark" />
      </GroveProvider>,
    );

    const container = portalContainerOf("Dark");
    expect(container?.parentElement).toBe(document.body);
    expect(container).toHaveAttribute("data-grove-color-scheme", "dark");
    expect(container?.style.getPropertyValue("--color-surface")).toBe(
      darkTheme["color-surface"],
    );
    expect(container?.style.colorScheme).toBe("dark");
  });

  it("gives each themed provider its own container", () => {
    render(
      <>
        <GroveProvider router={router} colorScheme="dark">
          <OpenDialog title="Dark" />
        </GroveProvider>
        <GroveProvider router={router} colorScheme="light">
          <OpenDialog title="Light" />
        </GroveProvider>
      </>,
    );

    const dark = portalContainerOf("Dark");
    const light = portalContainerOf("Light");
    expect(dark).not.toBe(light);
    expect(dark).toHaveAttribute("data-grove-color-scheme", "dark");
    expect(light).toHaveAttribute("data-grove-color-scheme", "light");
  });

  it("themes a provider nested in an unthemed one", () => {
    render(
      <GroveProvider router={router}>
        <GroveProvider router={router} colorScheme="dark">
          <OpenDialog title="Nested" />
        </GroveProvider>
      </GroveProvider>,
    );

    expect(portalContainerOf("Nested")).toHaveAttribute(
      "data-grove-color-scheme",
      "dark",
    );
  });

  it("uses the body without a themed provider", () => {
    render(
      <GroveProvider router={router}>
        <OpenDialog title="Plain" />
      </GroveProvider>,
    );

    expect(portalContainerOf("Plain")).toBeNull();
  });

  it("removes its container on unmount", () => {
    const { unmount } = render(
      <GroveProvider router={router} colorScheme="dark">
        <OpenDialog title="Dark" />
      </GroveProvider>,
    );
    expect(
      document.querySelectorAll("[data-grove-portal-container]"),
    ).toHaveLength(1);

    unmount();

    expect(
      document.querySelectorAll("[data-grove-portal-container]"),
    ).toHaveLength(0);
  });

  it("leaves the host page's own theme on the document root untouched", () => {
    const { style } = document.documentElement;
    style.setProperty("--color-primary", "rgb(1 2 3)");
    style.colorScheme = "light";

    const { unmount } = render(
      <GroveProvider router={router} colorScheme="dark">
        <OpenDialog title="Dark" />
      </GroveProvider>,
    );
    expect(style.getPropertyValue("--color-primary")).toBe("rgb(1 2 3)");
    expect(style.colorScheme).toBe("light");
    unmount();

    expect(style.getPropertyValue("--color-primary")).toBe("rgb(1 2 3)");
    expect(style.colorScheme).toBe("light");
    style.removeProperty("--color-primary");
    style.removeProperty("color-scheme");
  });

  it("hydrates server-rendered markup and then portals into its container", async () => {
    const app = (
      <GroveProvider router={router} colorScheme="dark">
        <OpenDialog title="Hydrated" />
      </GroveProvider>
    );
    const host = document.createElement("div");
    host.innerHTML = renderToString(app);
    document.body.append(host);
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const onRecoverableError = vi.fn();

    let root: Root | undefined;
    await act(async () => {
      root = hydrateRoot(host, app, { onRecoverableError });
      await Promise.resolve();
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    expect(portalContainerOf("Hydrated")).toHaveAttribute(
      "data-grove-color-scheme",
      "dark",
    );
    act(() => root?.unmount());
    host.remove();
    consoleError.mockRestore();
  });

  it("attaches portaled content to the document before its refs run", () => {
    const connected: boolean[] = [];
    render(
      <GroveProvider router={router} colorScheme="dark">
        <Dialog open>
          <DialogContent
            aria-describedby={undefined}
            ref={(node) => {
              if (node) connected.push(node.isConnected);
            }}
          >
            <DialogTitle>Connected</DialogTitle>
          </DialogContent>
        </Dialog>
      </GroveProvider>,
    );

    expect(connected.length).toBeGreaterThan(0);
    expect(connected.every(Boolean)).toBe(true);
  });

  it("replaces the tokens of an earlier color scheme", () => {
    const { rerender } = render(
      <GroveProvider
        router={router}
        colorScheme="dark"
        themes={{ dark: { ...darkTheme, "color-custom": "rgb(1 2 3)" } }}
      >
        <OpenDialog title="Switching" />
      </GroveProvider>,
    );
    rerender(
      <GroveProvider router={router} colorScheme="light">
        <OpenDialog title="Switching" />
      </GroveProvider>,
    );

    const container = portalContainerOf("Switching");
    expect(container).toHaveAttribute("data-grove-color-scheme", "light");
    expect(container).toHaveAttribute(
      "data-grove-color-scheme-preference",
      "light",
    );
    expect(container?.style.getPropertyValue("--color-custom")).toBe("");
  });
});
