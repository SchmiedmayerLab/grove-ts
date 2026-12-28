//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { type GroveContextRouter, GroveProvider } from "@/GroveProvider";
import { renderWithProviders } from "@/tests/helpers";
import { Breadcrumbs } from ".";
import { mockBreadcrumbs } from "./Breadcrumb.mocks";

describe("Breadcrumb", () => {
  it("renders links and active item", () => {
    renderWithProviders(
      <Breadcrumbs breadcrumbs={mockBreadcrumbs} maxToDisplay={999} />,
    );
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(mockBreadcrumbs.length);
    const home = screen.getByText("Home");
    expect(home).toHaveRole("link");

    const activePage = screen.getByText("Props");
    expect(activePage).toHaveRole("link");
    expect(activePage).toHaveAttribute("aria-current", "page");
  });

  it("truncates items within dropdown if there is too many", async () => {
    renderWithProviders(
      <Breadcrumbs breadcrumbs={mockBreadcrumbs} maxToDisplay={3} />,
    );

    const more = screen.getByText("More");
    expect(more).toBeInTheDocument();
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(3);

    const visibleLabels = ["Home", "Full component", "Props"];
    visibleLabels.forEach((text) => {
      const link = screen.getByText(text);
      expect(link).toBeInTheDocument();
    });

    const invisibleLabels = ["Docs", "Components", "Breadcrumbs"];
    invisibleLabels.forEach((text) => {
      const link = screen.queryByText(text);
      expect(link).not.toBeInTheDocument();
    });

    await userEvent.click(more);

    const items = screen.getAllByRole("menuitem");
    expect(items.map((item) => item.textContent)).toEqual(invisibleLabels);
  });

  it("doesn't truncate if there are not enough items", () => {
    renderWithProviders(
      <Breadcrumbs
        breadcrumbs={mockBreadcrumbs.slice(0, 3)}
        maxToDisplay={3}
      />,
    );

    const more = screen.queryByText("More");
    expect(more).not.toBeInTheDocument();
  });

  describe("hidden breadcrumbs", () => {
    const navigate = vi.fn();
    const router: GroveContextRouter = {
      Link: ({ onClick, ...props }) => (
        <a
          {...props}
          onClick={(event) => {
            onClick?.(event);
            event.preventDefault();
            navigate(props.href);
          }}
        />
      ),
    };

    const renderTruncated = () =>
      render(
        <GroveProvider router={router}>
          <Breadcrumbs breadcrumbs={mockBreadcrumbs} maxToDisplay={3} />
        </GroveProvider>,
      );

    beforeEach(() => {
      navigate.mockClear();
    });

    it("follows the focused link when Enter is pressed", async () => {
      const user = userEvent.setup();
      renderTruncated();

      await user.tab();
      await user.tab();
      const trigger = screen.getByRole("button", {
        name: "Show hidden breadcrumbs",
      });
      expect(trigger).toHaveFocus();

      await user.keyboard("{Enter}");
      const docs = screen.getByRole("menuitem", { name: "Docs" });
      expect(docs).toHaveFocus();

      await user.keyboard("{ArrowDown}");
      const components = screen.getByRole("menuitem", { name: "Components" });
      expect(components).toHaveFocus();

      await user.keyboard("{Enter}");
      expect(navigate).toHaveBeenCalledExactlyOnceWith("/docs/components");
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });

    it("follows the link when the menu item is clicked", async () => {
      const user = userEvent.setup();
      renderTruncated();

      await user.click(
        screen.getByRole("button", { name: "Show hidden breadcrumbs" }),
      );
      await user.click(screen.getByRole("menuitem", { name: "Breadcrumbs" }));

      expect(navigate).toHaveBeenCalledExactlyOnceWith(
        "/docs/components/breadcrumbs",
      );
    });
  });
});
