//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta, StoryObj } from "@storybook/react";
import { times } from "@/utils/misc";
import {
  Breadcrumbs as BreadcrumbsComponent,
  BreadcrumbsRoot,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./Breadcrumb";
import { mockBreadcrumbs } from "./Breadcrumb.mocks";

const meta: Meta = {
  title: "Components/Breadcrumb",
};

type Story = StoryObj<typeof BreadcrumbsComponent>;

export default meta;

export const Breadcrumbs: Story = {
  args: {
    maxToDisplay: 3,
  },
  render: (args) => (
    <>
      {times(mockBreadcrumbs.length, (index) => (
        <BreadcrumbsComponent
          key={index}
          {...args}
          breadcrumbs={mockBreadcrumbs.slice(0, index + 1)}
        />
      ))}
    </>
  ),
};

export const Primivites = () => (
  <BreadcrumbsRoot>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="/">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="/components">Components</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </BreadcrumbsRoot>
);
