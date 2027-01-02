//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import {
  type ComponentProps,
  type CSSProperties,
  createContext,
  use,
  useMemo,
} from "react";
import { cn } from "@/utils/className";
import { ToggleButton, type ToggleStyleProps } from "../Toggle/ToggleButton";

type ToggleGroupOrientation = "horizontal" | "vertical";

interface ToggleGroupContextProps extends ToggleStyleProps {
  isJoined: boolean;
  orientation: ToggleGroupOrientation;
}

const ToggleGroupContext = createContext<ToggleGroupContextProps>({
  isJoined: false,
  orientation: "horizontal",
});

export type ToggleGroupProps = ComponentProps<
  typeof ToggleGroupPrimitive.Root
> &
  ToggleStyleProps & {
    /**
     * Gap between the items, in steps of the spacing scale of Tailwind CSS.
     * `0` joins the items into one segmented control with shared edges.
     *
     * @default 2
     */
    spacing?: number;
    /**
     * Direction in which the items are laid out.
     * Arrow keys move the focus in both directions either way, like in a native radio group.
     *
     * @default "horizontal"
     */
    orientation?: ToggleGroupOrientation;
  };

/**
 * A set of related toggles that move focus with the arrow keys.
 *
 * - `type="single"`: one item can be on at a time, like a view switch.
 *   Screen readers announce a radio group, and the value is a string.
 *   Clicking the item that is on turns it off and reports an empty string, so ignore that value when one item must stay on.
 * - `type="multiple"`: any items can be on, like text formatting.
 *   Screen readers announce a toolbar of toggle buttons, and the value is an array of strings.
 *
 * Tab moves into the group once, to the item that is on or to the first item, and arrow keys move between the items.
 * Name the group with `aria-label` or `aria-labelledby`.
 * `variant`, `intent` and `size` apply to every {@link ToggleGroupItem}, which can override them.
 *
 * Built on top of [radix-ui Toggle Group](https://www.radix-ui.com/primitives/docs/components/toggle-group)
 *
 * @example
 * ```tsx
 * // View switch that always keeps one view selected
 * <ToggleGroup
 *   type="single"
 *   aria-label="Document view"
 *   value={view}
 *   onValueChange={(next) => next && setView(next)}
 * >
 *   <ToggleGroupItem value="preview">Preview</ToggleGroupItem>
 *   <ToggleGroupItem value="markdown">Markdown</ToggleGroupItem>
 * </ToggleGroup>
 * ```
 *
 * @example
 * ```tsx
 * // Joined filters, any number of them on
 * <ToggleGroup type="multiple" variant="outline" spacing={0} aria-label="Filters">
 *   <ToggleGroupItem value="active">Active</ToggleGroupItem>
 *   <ToggleGroupItem value="paused">Paused</ToggleGroupItem>
 * </ToggleGroup>
 * ```
 */
export const ToggleGroup = ({
  className,
  variant,
  intent,
  size,
  spacing = 2,
  orientation = "horizontal",
  style,
  children,
  ...props
}: ToggleGroupProps) => {
  const isJoined = spacing === 0;
  const contextValue = useMemo(
    () => ({ variant, intent, size, isJoined, orientation }),
    [variant, intent, size, isJoined, orientation],
  );
  return (
    <ToggleGroupPrimitive.Root
      data-slot="toggle-group"
      data-spacing={spacing}
      data-orientation={orientation}
      aria-orientation={orientation}
      style={{ "--toggle-group-gap": spacing, ...style } as CSSProperties}
      className={cn(
        "flex w-fit items-center gap-[--spacing(var(--toggle-group-gap))]",
        orientation === "vertical" && "flex-col items-stretch",
        className,
      )}
      {...props}
    >
      <ToggleGroupContext value={contextValue}>{children}</ToggleGroupContext>
    </ToggleGroupPrimitive.Root>
  );
};

/**
 * The inset shadow draws a line between neighbors that are both on, which would otherwise look like one item.
 */
const joinedClassNames = {
  horizontal: {
    shape:
      "rounded-none first:rounded-l-md last:rounded-r-md [[data-state=on]+&]:data-[state=on]:inset-shadow-[1px_0_var(--intent-on-solid)]",
    outline: "-ml-px first:ml-0",
  },
  vertical: {
    shape:
      "rounded-none first:rounded-t-md last:rounded-b-md [[data-state=on]+&]:data-[state=on]:inset-shadow-[0_1px_var(--intent-on-solid)]",
    outline: "-mt-px first:mt-0",
  },
};

export interface ToggleGroupItemProps
  extends
    Omit<ComponentProps<typeof ToggleGroupPrimitive.Item>, "asChild">,
    ToggleStyleProps {}

/**
 * One toggle of a {@link ToggleGroup}.
 * `value` identifies it in the value of the group.
 * Takes `variant`, `intent` and `size` from the group unless set here.
 *
 * A toggle that holds only an icon needs an `aria-label`.
 *
 * @example
 * ```tsx
 * <ToggleGroupItem value="markdown">Markdown</ToggleGroupItem>
 * ```
 */
export const ToggleGroupItem = ({
  className,
  value,
  disabled,
  variant: variantProp,
  intent,
  size,
  ...props
}: ToggleGroupItemProps) => {
  const context = use(ToggleGroupContext);
  const variant = variantProp ?? context.variant;
  const joined = joinedClassNames[context.orientation];
  return (
    <ToggleGroupPrimitive.Item asChild value={value} disabled={disabled}>
      <ToggleButton
        data-slot="toggle-group-item"
        variant={variant}
        intent={intent ?? context.intent}
        size={size ?? context.size}
        className={cn(
          "shrink-0 focus-visible:z-20",
          context.isJoined && joined.shape,
          context.isJoined &&
            variant === "outline" &&
            cn(joined.outline, "data-[state=on]:z-10"),
          className,
        )}
        {...props}
      />
    </ToggleGroupPrimitive.Item>
  );
};
