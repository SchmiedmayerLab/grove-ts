//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { useControllableState } from "@radix-ui/react-use-controllable-state";
import type { ComponentProps, ReactNode } from "react";
import { Checkbox } from "@/components/Checkbox";
import { SideLabel } from "@/components/SideLabel";
import type { SelectionIntent } from "@/theme/intents";
import { cn } from "@/utils/className";

const emptyCheckboxValues: never[] = [];

/**
 * An option takes every property of {@link Checkbox}, such as `disabled` or `id`,
 * except those that `CheckboxGroup` controls.
 */
export interface CheckboxOption<
  T extends string | number = string,
> extends Omit<
  ComponentProps<typeof Checkbox>,
  | "value"
  | "checked"
  | "defaultChecked"
  | "onCheckedChange"
  | "children"
  | "asChild"
> {
  /**
   * Label to display next to the checkbox.
   * Can be a string or a ReactNode for more complex labels.
   */
  label: ReactNode;
  /**
   * Value associated with this checkbox option.
   */
  value: T;
}

export interface CheckboxGroupProps<
  T extends string | number = string,
> extends Omit<ComponentProps<"div">, "defaultValue" | "onChange"> {
  /**
   * Options to render as checkboxes.
   */
  options: Array<CheckboxOption<T>>;
  /**
   * Currently selected values.
   */
  value?: T[];
  /**
   * Callback fired when the values change.
   */
  onChange?: (values: T[]) => void;
  /**
   * Default values to be selected initially for uncontrolled usage.
   */
  defaultValue?: T[];
  /**
   * Direction of the checkbox group.
   *
   * - `row`: Arranges checkbox horizontally in a row with wrapping if necessary
   * - `column`: Arranges checkbox vertically in a column
   *
   * @default "column"
   */
  direction?: "row" | "column";
  /**
   * Color of the checked options.
   *
   * @default The `defaultIntent` of `GroveProvider`
   */
  intent?: SelectionIntent;
}

/**
 * A group of checkboxes for selecting multiple options.
 *
 * @template T The type of the value (string or number, supports enum)
 *
 * @example
 * ```tsx
 * <CheckboxGroup
 *   options={[
 *     { label: "Option 1", value: "option1" },
 *     { label: "Option 2", value: "option2" },
 *     { label: "Option 3", value: "option3" },
 *   ]}
 *   defaultValue={["option1"]}
 *   onChange={(values) => console.log(values)}
 * />
 * ```
 */
export const CheckboxGroup = <T extends string | number>({
  options,
  value: valueProp,
  onChange,
  defaultValue = emptyCheckboxValues,
  className,
  intent,
  direction = "column",
  ...props
}: CheckboxGroupProps<T>) => {
  const [value, setValue] = useControllableState({
    prop: valueProp,
    defaultProp: defaultValue,
    onChange,
    caller: "CheckboxGroup",
  });

  const handleChange = (optionValue: T, isChecked: boolean) => {
    const newValue = isChecked
      ? [...value, optionValue]
      : value.filter((selectedValue) => selectedValue !== optionValue);
    setValue(newValue);
  };

  return (
    <div
      data-slot="checkbox-group"
      role="group"
      className={cn(
        "flex gap-x-4 gap-y-2",
        direction === "column" ? "flex-col" : "flex-wrap",
        className,
      )}
      {...props}
    >
      {options.map(({ label, ...checkboxProps }) => (
        <SideLabel key={checkboxProps.value} label={label}>
          <Checkbox
            intent={intent}
            {...checkboxProps}
            checked={value.includes(checkboxProps.value)}
            onCheckedChange={(isChecked) =>
              handleChange(checkboxProps.value, !!isChecked)
            }
          />
        </SideLabel>
      ))}
    </div>
  );
};
