//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { ComponentProps } from "react";
import { cn } from "@/utils/className";

export interface TextareaProps extends ComponentProps<"textarea"> {}

/**
 * Styled HTML textarea element.
 */
export const Textarea = ({ className, ...props }: TextareaProps) => (
  <textarea
    data-slot="textarea"
    className={cn(
      "focus-ring invalid-state border-neutral-border bg-raised placeholder:text-foreground-muted flex min-h-20 w-full rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  />
);
