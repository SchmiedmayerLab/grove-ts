//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { act, render, screen } from "@testing-library/react";
import { type ComponentProps, useLayoutEffect, useState } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { Button } from "@/components/Button";
import { Checkbox } from "@/components/Checkbox";
import {
  Dialog,
  DialogContent,
  DialogPortal,
  DialogTitle,
} from "@/components/Dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/DropdownMenu";
import {
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
} from "@/components/Popover";
import { Sheet, SheetContent, SheetTitle } from "@/components/Sheet";
import { Switch } from "@/components/Switch";
import { Toggle } from "@/components/Toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ToggleGroup";
import { darkTheme } from "@/theme/dark";
import { lightTheme } from "@/theme/light";
import { GroveProvider } from "./GroveProvider";

const router = {
  Link: (props: ComponentProps<"a">) => <a {...props} />,
};

const root = document.documentElement;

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

  it("leaves the document root untouched by default", () => {
    const { container } = render(
      <GroveProvider router={router}>
        <main>Application</main>
      </GroveProvider>,
    );

    expect(root).not.toHaveAttribute("data-grove-color-scheme");
    expect(root.style).toHaveLength(0);
    expect(container.firstElementChild).toHaveTextContent("Application");
  });

  it.each([
    ["light", lightTheme],
    ["dark", darkTheme],
  ] as const)(
    "applies the %s theme to the document root",
    (colorScheme, theme) => {
      render(
        <GroveProvider router={router} colorScheme={colorScheme}>
          <main>Application</main>
        </GroveProvider>,
      );

      expect(root).toHaveAttribute("data-grove-color-scheme", colorScheme);
      expect(root).toHaveAttribute(
        "data-grove-color-scheme-preference",
        colorScheme,
      );
      expect(root.style.getPropertyValue("--color-page")).toBe(
        theme["color-page"],
      );
      expect(root.style.colorScheme).toBe(colorScheme);
      expect(root.style.color).toBe("var(--color-foreground)");
    },
  );

  it("follows changes to the system color scheme", () => {
    const mediaQueryList = createMediaQueryList(true);
    window.matchMedia = vi.fn(() => mediaQueryList);
    render(
      <GroveProvider router={router} colorScheme="system">
        <main>Application</main>
      </GroveProvider>,
    );

    expect(root).toHaveAttribute("data-grove-color-scheme", "dark");
    expect(root).toHaveAttribute(
      "data-grove-color-scheme-preference",
      "system",
    );

    act(() => {
      mediaQueryList.matches = false;
      const listener = mediaQueryList.addEventListener.mock.calls[0]?.[1];
      if (!listener) throw new Error("Missing color-scheme listener.");
      listener();
    });

    expect(root).toHaveAttribute("data-grove-color-scheme", "light");
    expect(root.style.getPropertyValue("--color-page")).toBe(
      lightTheme["color-page"],
    );
  });

  it("keeps the default of every token that a theme leaves out", () => {
    render(
      <GroveProvider
        router={router}
        colorScheme="dark"
        themes={{ dark: { "color-brand-solid": "rgb(11 105 77)" } }}
      />,
    );

    const { style } = document.documentElement;
    expect(style.getPropertyValue("--color-brand-solid")).toBe(
      "rgb(11 105 77)",
    );
    expect(style.getPropertyValue("--color-page")).toBe(
      darkTheme["color-page"],
    );
    // The quiet tint is mixed from the fill, so it follows without being set.
    expect(style.getPropertyValue("--color-brand-subtle")).toContain(
      "var(--color-brand-solid)",
    );
  });

  it("replaces custom tokens and removes the theme on unmount", () => {
    const { rerender, unmount } = render(
      <GroveProvider
        router={router}
        colorScheme="dark"
        themes={{ dark: { "color-custom": "rgb(125 211 252)" } }}
      />,
    );
    expect(root.style.getPropertyValue("--color-custom")).toBe(
      "rgb(125 211 252)",
    );

    rerender(<GroveProvider router={router} colorScheme="light" />);
    expect(root.style.getPropertyValue("--color-custom")).toBe("");
    expect(root.style.getPropertyValue("--color-page")).toBe(
      lightTheme["color-page"],
    );

    unmount();
    expect(root.style).toHaveLength(0);
    expect(root).not.toHaveAttribute("data-grove-color-scheme");
    expect(root).not.toHaveAttribute("data-grove-color-scheme-preference");
  });

  it("themes portaled content before its layout effects run", () => {
    const surfaces: string[] = [];
    const SurfaceProbe = () => {
      useLayoutEffect(() => {
        surfaces.push(root.style.getPropertyValue("--color-page"));
      }, []);
      return null;
    };
    render(
      <GroveProvider router={router} colorScheme="dark">
        <Dialog open>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Portaled</DialogTitle>
            <SurfaceProbe />
          </DialogContent>
        </Dialog>
      </GroveProvider>,
    );

    expect(screen.getByRole("dialog").parentElement).toBe(document.body);
    expect(surfaces).toEqual([darkTheme["color-page"]]);
  });
});

const OpenDialog = ({ title }: { title: string }) => (
  <Dialog open>
    <DialogContent aria-describedby={undefined}>
      <DialogTitle>{title}</DialogTitle>
    </DialogContent>
  </Dialog>
);

const getDialog = (title: string) =>
  // A second modal dialog hides the first from the accessibility tree.
  screen.getByRole("dialog", { name: title, hidden: true });

const createElement = () => {
  const element = document.createElement("div");
  document.body.append(element);
  onTestFinished(() => element.remove());
  return element;
};

describe("GroveProvider root", () => {
  beforeEach(() => {
    const mediaQueryList = createMediaQueryList(false);
    window.matchMedia = vi.fn(() => mediaQueryList);
  });

  it("applies the theme to the given element instead of the document root", () => {
    const element = createElement();
    const { unmount } = render(
      <GroveProvider router={router} colorScheme="dark" root={element} />,
    );

    expect(element).toHaveAttribute("data-grove-color-scheme", "dark");
    expect(element.style.getPropertyValue("--color-page")).toBe(
      darkTheme["color-page"],
    );
    expect(root).not.toHaveAttribute("data-grove-color-scheme");
    expect(root.style).toHaveLength(0);

    unmount();
    expect(element.style).toHaveLength(0);
    expect(element).not.toHaveAttribute("data-grove-color-scheme");
  });

  it.each([
    ["Dialog", <OpenDialog key="dialog" title="Content" />],
    [
      "Sheet",
      <Sheet key="sheet" open>
        <SheetContent aria-describedby={undefined}>
          <SheetTitle>Content</SheetTitle>
        </SheetContent>
      </Sheet>,
    ],
    [
      "DropdownMenu",
      <DropdownMenu key="menu" open>
        <DropdownMenuTrigger>Open</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Content</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    ],
    [
      "Popover",
      <PopoverRoot key="popover" open>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Content</PopoverContent>
      </PopoverRoot>,
    ],
  ])("renders %s content into the given element", (_, content) => {
    const element = createElement();
    render(
      <GroveProvider router={router} root={element}>
        {content}
      </GroveProvider>,
    );

    expect(element).toContainElement(screen.getByText("Content"));
  });

  it("prefers the container of a portal", () => {
    const element = createElement();
    const container = createElement();
    render(
      <GroveProvider router={router} root={element}>
        <Dialog open>
          <DialogPortal container={container}>
            <p>Content</p>
          </DialogPortal>
        </Dialog>
      </GroveProvider>,
    );

    expect(container).toContainElement(screen.getByText("Content"));
  });

  it("supports an element rendered by the application", () => {
    const Widget = () => {
      const [element, setElement] = useState<HTMLElement | null>(null);
      return (
        <div ref={setElement} data-testid="widget">
          <GroveProvider router={router} colorScheme="dark" root={element}>
            <OpenDialog title="Widget" />
          </GroveProvider>
        </div>
      );
    };
    render(<Widget />);

    const widget = screen.getByTestId("widget");
    expect(widget).toHaveAttribute("data-grove-color-scheme", "dark");
    expect(widget).toContainElement(getDialog("Widget"));
    expect(root.style).toHaveLength(0);
  });

  it("keeps providers with their own elements independent", () => {
    const dark = createElement();
    const light = createElement();
    render(
      <>
        <GroveProvider router={router} colorScheme="dark" root={dark}>
          <GroveProvider router={router}>
            <OpenDialog title="Dark" />
          </GroveProvider>
        </GroveProvider>
        <GroveProvider router={router} colorScheme="light" root={light}>
          <OpenDialog title="Light" />
        </GroveProvider>
      </>,
    );

    expect(dark).toHaveAttribute("data-grove-color-scheme", "dark");
    expect(dark).toContainElement(getDialog("Dark"));
    expect(light).toHaveAttribute("data-grove-color-scheme", "light");
    expect(light).toContainElement(getDialog("Light"));
  });
});

describe("GroveProvider server rendering", () => {
  beforeEach(() => {
    const mediaQueryList = createMediaQueryList(true);
    window.matchMedia = vi.fn(() => mediaQueryList);
  });

  it("includes only the selected theme in the markup", () => {
    const markup = renderToString(
      <GroveProvider router={router} colorScheme="dark" />,
    );

    expect(markup).toContain(`--color-page:${darkTheme["color-page"]}`);
    expect(markup).not.toContain(lightTheme["color-page"]);
  });

  it("omits the theme without a color scheme or while the root is not mounted", () => {
    expect(renderToString(<GroveProvider router={router} />)).toBe("");
    expect(
      renderToString(
        <GroveProvider router={router} colorScheme="dark" root={null} />,
      ),
    ).toBe("");
  });

  it("hydrates the system color scheme and hands the theme over to the document root", async () => {
    const app = (
      <GroveProvider router={router} colorScheme="system">
        <OpenDialog title="Hydrated" />
      </GroveProvider>
    );
    const host = createElement();
    host.innerHTML = renderToString(app);
    expect(host.querySelector("style")?.textContent).toContain(
      "@media (prefers-color-scheme:dark)",
    );
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const onRecoverableError = vi.fn();

    let reactRoot: Root | undefined;
    await act(async () => {
      reactRoot = hydrateRoot(host, app, { onRecoverableError });
      await Promise.resolve();
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    expect(host.querySelector("style")).toBeNull();
    expect(root).toHaveAttribute("data-grove-color-scheme", "dark");
    expect(getDialog("Hydrated").parentElement).toBe(document.body);
    act(() => reactRoot?.unmount());
    consoleError.mockRestore();
  });

  it("applies the default intent to main actions and selections only", () => {
    render(
      <GroveProvider router={router} defaultIntent="brand">
        <Button>Save</Button>
        <Button variant="outline">Cancel</Button>
        <Button intent="danger">Delete</Button>
        <Checkbox />
        <Toggle>Pin</Toggle>
        <ToggleGroup type="multiple">
          <ToggleGroupItem value="active">Active</ToggleGroupItem>
        </ToggleGroup>
        <GroveProvider router={router}>
          <Switch />
        </GroveProvider>
        <GroveProvider router={router} defaultIntent="neutral">
          <Button>Embedded</Button>
        </GroveProvider>
      </GroveProvider>,
    );

    const getButtonIntent = (name: string) =>
      screen.getByRole("button", { name }).dataset.intent;
    expect(getButtonIntent("Save")).toBe("brand");
    expect(getButtonIntent("Cancel")).toBe("neutral");
    expect(getButtonIntent("Delete")).toBe("danger");
    expect(getButtonIntent("Embedded")).toBe("neutral");
    expect(getButtonIntent("Pin")).toBe("brand");
    expect(getButtonIntent("Active")).toBe("brand");
    expect(screen.getByRole("checkbox").dataset.intent).toBe("brand");
    expect(screen.getByRole("switch").dataset.intent).toBe("brand");
  });
});
