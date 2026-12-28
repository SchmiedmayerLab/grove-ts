//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { ReactNode } from "react";

interface PageTitleProps {
  /**
   * Main title text.
   */
  title?: ReactNode;
  /**
   * Optional subtitle text.
   */
  subTitle?: ReactNode;
  /**
   * Optional icon to display before the title
   */
  icon?: ReactNode;
}

/**
 * A component for displaying page titles with optional icon and subtitle.
 * Used in the {@link DashboardLayoutProps#title|DashboardLayout's title} slot to provide consistent title styling.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <PageTitle
 *   title="Dashboard"
 *   icon={<Home />}
 * />
 * ```
 *
 * @example
 * ```tsx
 * // Helps to identify a resource
 * <PageTitle
 *   title="Edit user"
 *   subTitle="example@example.com"
 *   icon={<User />}
 * />
 * ```
 */
export const PageTitle = ({ title, subTitle, icon }: PageTitleProps) => (
  <div data-slot="page-title" className="flex items-center gap-2 lg:gap-4">
    {icon ? (
      <div
        className="bg-neutral-subtle flex items-center justify-center rounded-lg p-2 **:[svg]:size-5 lg:**:[svg]:size-6"
        aria-hidden
      >
        {icon}
      </div>
    ) : null}
    <div className="flex flex-col">
      {title ? <h1 className="font-medium lg:text-xl">{title}</h1> : null}
      {subTitle ? <h2 className="text-xs lg:text-sm">{subTitle}</h2> : null}
    </div>
  </div>
);
