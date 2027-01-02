//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { cva, type VariantProps } from "class-variance-authority";
import { Progress as ProgressPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { intents } from "@/theme/intents";
import { cn } from "@/utils/className";

const progressVariance = cva(
  "bg-intent-subtle relative h-1 w-full overflow-hidden rounded-full",
  {
    variants: {
      /**
       * Controls the meaning of the progress bar, and with it the color.
       *
       * @default "neutral"
       */
      intent: intents,
    },
    defaultVariants: {
      intent: "neutral",
    },
  },
);

type ProgressProps = ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof progressVariance>;

/**
 * Displays a progress bar indicating completion of a task.
 *
 * @example
 * ```tsx
 * <Progress value={50} />
 * ```
 *
 * @example
 * ```tsx
 * <Progress value={75} intent="danger" />
 * ```
 */
export const Progress = ({
  className,
  value: valueProp,
  max: maxProp = 100,
  intent = "neutral",
  ...props
}: ProgressProps) => {
  const max = Number.isFinite(maxProp) && maxProp > 0 ? maxProp : 100;
  const value = Math.min(Math.max(valueProp ?? 0, 0), max);
  const percentage = (value / max) * 100;

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-intent={intent}
      className={cn(progressVariance({ intent }), className)}
      value={value}
      max={max}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="bg-intent-solid size-full flex-1 transition"
        style={{
          transform: `translateX(-${100 - percentage}%)`,
        }}
      />
    </ProgressPrimitive.Root>
  );
};
