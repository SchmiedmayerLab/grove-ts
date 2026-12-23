//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@/tests/helpers";
import { IconGrid, type IconData } from "./IconGrid";

/** Imports a fresh IconGrid module, so its cached icon data starts empty, with the given icon data module. */
const importIconGrid = async (
  iconsDataModule: () => { iconsData: IconData[] },
) => {
  vi.resetModules();
  vi.doMock("../IconPicker/iconsData", iconsDataModule);
  const { IconGrid: IsolatedIconGrid } = await import("./IconGrid");
  return IsolatedIconGrid;
};

const mockIcons: IconData[] = [
  { name: "bird", categories: [], tags: [] },
  { name: "cat", categories: [], tags: [] },
  { name: "dog", categories: [], tags: [] },
  { name: "rabbit", categories: [], tags: [] },
  { name: "rat", categories: [], tags: [] },
];

describe("IconGrid", () => {
  afterEach(() => {
    vi.doUnmock("../IconPicker/iconsData");
  });

  beforeEach(() => {
    Object.defineProperty(HTMLElement.prototype, "offsetHeight", {
      value: 800,
    });
    Object.defineProperty(HTMLElement.prototype, "offsetWidth", {
      value: 800,
    });
    // The virtualizer measures the scroll viewport with the client dimensions.
    Object.defineProperty(HTMLElement.prototype, "clientHeight", {
      value: 800,
    });
    Object.defineProperty(HTMLElement.prototype, "clientWidth", {
      value: 800,
    });
  });

  it("renders icon buttons with custom icons", () => {
    renderWithProviders(<IconGrid icons={mockIcons} />);

    mockIcons.forEach((icon) => {
      const button = screen.getByRole("button", {
        name: new RegExp(icon.name, "i"),
      });
      expect(button).toBeInTheDocument();
    });
  });

  it("renders custom grid dimensions", () => {
    renderWithProviders(
      <IconGrid icons={mockIcons} columns={4} visibleRows={3} rowHeight={48} />,
    );

    // All icons should still be rendered
    mockIcons.forEach((icon) => {
      const button = screen.getByRole("button", {
        name: new RegExp(icon.name, "i"),
      });
      expect(button).toBeInTheDocument();
    });
  });

  it("filters icons based on search term", async () => {
    renderWithProviders(<IconGrid icons={mockIcons} searchTerm="bird" />);

    const birdButton = await screen.findByRole("button", { name: /bird/i });
    expect(birdButton).toBeInTheDocument();

    // Other icons should not be visible
    expect(
      screen.queryByRole("button", { name: /cat/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /dog/i }),
    ).not.toBeInTheDocument();
  });

  it("shows empty state when no icons match search", () => {
    renderWithProviders(
      <IconGrid icons={mockIcons} searchTerm="nonexistent" />,
    );

    const emptyState = screen.getByText(/No icon found/i);
    expect(emptyState).toBeInTheDocument();
  });

  it("calls onValueChange when icon is clicked", async () => {
    const user = userEvent.setup();
    const handleValueChange = vi.fn();

    renderWithProviders(
      <IconGrid icons={mockIcons} onValueChange={handleValueChange} />,
    );

    const birdButton = screen.getByRole("button", { name: /bird/i });
    await user.click(birdButton);

    expect(handleValueChange).toHaveBeenCalledWith("bird");
  });

  it("does not submit a containing form when an icon is selected", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();
    const handleValueChange = vi.fn();

    renderWithProviders(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit();
        }}
      >
        <IconGrid icons={mockIcons} onValueChange={handleValueChange} />
      </form>,
    );

    await user.click(screen.getByRole("button", { name: /bird/i }));

    expect(handleValueChange).toHaveBeenCalledWith("bird");
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it("shows the loading skeleton until the icon data loads", async () => {
    const IsolatedIconGrid = await importIconGrid(() => ({
      iconsData: mockIcons,
    }));

    renderWithProviders(<IsolatedIconGrid />);

    expect(screen.getByTestId("icon-grid-skeleton")).toBeInTheDocument();
    expect(
      await screen.findByRole("button", { name: /bird/i }),
    ).toBeInTheDocument();
  });

  it("renders a later grid without the loading skeleton", async () => {
    const IsolatedIconGrid = await importIconGrid(() => ({
      iconsData: mockIcons,
    }));
    const first = renderWithProviders(<IsolatedIconGrid />);
    await screen.findByRole("button", { name: /bird/i });
    first.unmount();

    renderWithProviders(<IsolatedIconGrid />);

    expect(screen.queryByTestId("icon-grid-skeleton")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /bird/i })).toBeInTheDocument();
  });

  it("shows tooltips on hover when enabled", async () => {
    const user = userEvent.setup();

    renderWithProviders(<IconGrid icons={mockIcons} showTooltip={true} />);

    const birdButton = screen.getByTestId(`icon-renderer-bird`);
    fireEvent.mouseOver(birdButton);

    const tooltipTrigger = screen.getByTestId(`icon-tooltip-trigger-bird`);
    expect(tooltipTrigger).toBeInTheDocument();

    await user.hover(tooltipTrigger);

    const tooltip = await screen.findByTestId("icon-tooltip");
    expect(tooltip).toHaveTextContent("Bird");
  });

  it("does not show tooltips when disabled", () => {
    renderWithProviders(<IconGrid icons={mockIcons} showTooltip={false} />);

    const birdButton = screen.getByTestId(`icon-renderer-bird`);
    fireEvent.mouseOver(birdButton);

    expect(
      screen.queryByTestId(`icon-tooltip-trigger-bird`),
    ).not.toBeInTheDocument();
    expect(screen.queryByTestId("icon-tooltip")).not.toBeInTheDocument();
  });

  it("stops showing the loading state when the icon data fails to load", async () => {
    const IsolatedIconGrid = await importIconGrid(() => {
      throw new Error("Unavailable");
    });

    renderWithProviders(<IsolatedIconGrid />);

    expect(screen.getByTestId("icon-grid-skeleton")).toBeInTheDocument();
    await waitFor(() => {
      expect(
        screen.queryByTestId("icon-grid-skeleton"),
      ).not.toBeInTheDocument();
    });
  });
});
