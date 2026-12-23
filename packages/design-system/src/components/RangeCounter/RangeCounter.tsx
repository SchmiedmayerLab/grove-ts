//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { ComponentProps } from "react";
import { useGroveTranslations } from "@/messages/messages";
import { cn } from "@/utils/className";

export interface RangeCounterProps extends Omit<ComponentProps<"p">, "start"> {
  /**
   * Count of all items.
   */
  all: number;
  /**
   * Number of the last item in the current range.
   */
  end: number;
  /**
   * Number of the first item in the current range.
   */
  start: number;
}

/**
 * Shows a range of displayed items.
 * Useful for showing pagination or filter results.
 */
export const RangeCounter = ({
  all,
  end,
  start,
  className,
  ...props
}: RangeCounterProps) => {
  const t = useGroveTranslations();
  return (
    <p
      data-slot="range-counter"
      className={cn("text-muted-foreground text-sm font-medium", className)}
      {...props}
    >
      {t("rangeCounter.range", {
        start: String(start),
        end: String(end),
        all: String(all),
      })}
    </p>
  );
};
