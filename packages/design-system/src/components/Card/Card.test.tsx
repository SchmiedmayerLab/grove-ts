//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from ".";

describe("Card", () => {
  it("renders element", () => {
    render(<Card>Lorem</Card>);

    const element = screen.getByText("Lorem");
    expect(element).toBeInTheDocument();
  });

  it("renders with asChild", () => {
    render(
      <Card asChild>
        <article>Content as article</article>
      </Card>,
    );

    const article = screen.getByRole("article");
    expect(article).toBeInTheDocument();
    expect(article).toHaveTextContent("Content as article");
  });

  it("renders CardHeader", () => {
    render(
      <Card>
        <CardHeader>Header content</CardHeader>
      </Card>,
    );

    expect(screen.getByText("Header content")).toBeInTheDocument();
  });

  it("renders CardTitle with asChild", () => {
    render(
      <CardTitle asChild>
        <h2>Custom heading</h2>
      </CardTitle>,
    );

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("Custom heading");
  });

  it("keeps the default element and heading of CardHeader and CardTitle", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
        </CardHeader>
      </Card>,
    );

    expect(screen.getByRole("banner")).toHaveAttribute(
      "data-slot",
      "card-header",
    );
    expect(screen.getByRole("heading", { level: 5 })).toHaveTextContent(
      "Title",
    );
  });

  it("composes header, description, content, and footer", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
          <CardDescription>Description</CardDescription>
        </CardHeader>
        <CardContent>Content</CardContent>
        <CardFooter>
          <button type="button">Save</button>
        </CardFooter>
      </Card>,
    );

    const description = screen.getByText("Description");
    expect(description.tagName).toBe("P");
    expect(description).toHaveAttribute("data-slot", "card-description");
    expect(screen.getByRole("banner")).toContainElement(description);

    const content = screen.getByText("Content");
    expect(content).toHaveAttribute("data-slot", "card-content");

    const footer = screen.getByRole("button", { name: "Save" }).parentElement;
    expect(footer).toHaveAttribute("data-slot", "card-footer");
    expect(footer?.tagName).toBe("DIV");
  });

  it("renders the new parts with asChild", () => {
    render(
      <>
        <CardDescription asChild>
          <div>Description</div>
        </CardDescription>
        <CardContent asChild>
          <ul>
            <li>Item</li>
          </ul>
        </CardContent>
        <CardFooter asChild>
          <footer>Footer</footer>
        </CardFooter>
      </>,
    );

    const description = screen.getByText("Description");
    expect(description.tagName).toBe("DIV");
    expect(description).toHaveAttribute("data-slot", "card-description");
    expect(screen.getByRole("list")).toHaveAttribute(
      "data-slot",
      "card-content",
    );
    expect(screen.getByRole("contentinfo")).toHaveAttribute(
      "data-slot",
      "card-footer",
    );
  });
});
