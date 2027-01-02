//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { ComponentProps } from "react";
import { cn } from "@/utils/className";

export interface NativeSelectProps extends ComponentProps<"select"> {}

/**
 * A native `<select>` with the style of {@link Input}.
 *
 * Use it where the platform picker fits better than the searchable {@link Select}:
 * long option lists that render often, `multiple` selection or a list box `size`, `<optgroup>` groups,
 * an empty choice, and the system picker on touch devices.
 *
 * @example
 * ```tsx
 * <NativeSelect value={value} onChange={(event) => setValue(event.target.value)}>
 *   <option value="">None</option>
 *   <optgroup label="Fruits">
 *     <option value="apple">Apple</option>
 *   </optgroup>
 * </NativeSelect>
 * ```
 */
export const NativeSelect = ({ className, ...props }: NativeSelectProps) => (
  <select
    data-slot="native-select"
    className={cn(
      "focus-ring invalid-state border-neutral-border bg-raised w-full min-w-0 rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50",
      props.multiple || (props.size ?? 0) > 1
        ? "h-auto"
        : "native-select-chevron h-10",
      className,
    )}
    {...props}
  />
);
