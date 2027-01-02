//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { ComponentProps } from "react";
import { cn } from "@/utils/className";

/**
 * Text to be displayed over a Separator
 */
export const SeparatorText = ({
  className,
  children,
  ...props
}: ComponentProps<"div">) => (
  <div
    data-slot="separator-text"
    className={cn(
      "flex items-center justify-center absolute -top-2.5 left-0 w-full text-sm",
      className,
    )}
    {...props}
  >
    <div className="bg-page text-foreground-muted px-4">{children}</div>
  </div>
);
