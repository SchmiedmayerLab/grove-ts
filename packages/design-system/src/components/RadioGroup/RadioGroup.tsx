//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";
import { Radio } from "@/components/Radio";
import { SideLabel } from "@/components/SideLabel";
import type { SelectionIntent } from "@/theme/intents";
import { cn } from "@/utils/className";

/**
 * An option takes every property of {@link Radio}, such as `disabled` or `id`,
 * except those that `RadioGroup` controls.
 */
export interface RadioOption<T extends string = string> extends Omit<
  ComponentProps<typeof Radio>,
  "value" | "checked" | "children" | "asChild"
> {
  /**
   * Label to display next to the radio.
   */
  label: ReactNode;
  /**
   * Value associated with this option.
   */
  value: T;
}

export interface RadioGroupProps<T extends string> extends Omit<
  ComponentProps<typeof RadioGroupPrimitive.Root>,
  "value" | "onValueChange" | "defaultValue" | "onChange"
> {
  /**
   * Array of options to be displayed in the radio group.
   */
  options: Array<RadioOption<T>>;
  /**
   * The currently selected value.
   */
  value?: T;
  /**
   * Callback fired when the value changes.
   *
   * onChange name is used to keep compatibility with {@link Field} component.
   */
  onChange?: (value: T) => void;
  /**
   * Default value to be selected initially for uncontrolled usage.
   */
  defaultValue?: T;
  /**
   * Direction of the radio group.
   *
   * - `row`: Arranges radio buttons horizontally in a row with wrapping if necessary
   * - `column`: Arranges radio buttons vertically in a column
   *
   * @default "column"
   */
  direction?: "row" | "column";
  /**
   * Color of the selected option.
   *
   * @default The `defaultIntent` of `GroveProvider`
   */
  intent?: SelectionIntent;
  className?: string;
}

/**
 * A component that composes a complete radio group with labeled options.
 *
 * This component renders a list of radio buttons with labels, arranged horizontally or vertically, with appropriate spacing and wrapping behavior.
 * It's recommended to use this component instead of the primitive {@link Radio} component, unless you need complex custom behavior.
 *
 * @template T The type of the value (string usually, but supports enum)
 *
 * @example
 * ```tsx
 * // Basic usage with string values
 * <RadioGroup
 *   options={[
 *     { label: "Option 1", value: "option1" },
 *     { label: "Option 2", value: "option2" }
 *   ]}
 *   onChange={(value) => console.log(value)}
 * />
 * ```
 *
 * @example
 * ```tsx
 * // With controlled value
 * const [value, setValue] = useState("option1");
 * <RadioGroup
 *   options={[
 *     { label: "Option 1", value: "option1" },
 *     { label: "Option 2", value: "option2" }
 *   ]}
 *   value={value}
 *   onChange={setValue}
 * />
 * ```
 *
 * @example
 * ```tsx
 * // Horizontal layout
 * <RadioGroup
 *   direction="row"
 *   options={[
 *     { label: "Option 1", value: "option1" },
 *     { label: "Option 2", value: "option2" }
 *   ]}
 *   onChange={handleChange}
 * />
 * ```
 *
 * @example
 * ```tsx
 * // With a disabled option
 * <RadioGroup
 *   options={[
 *     { label: "Option 1", value: "option1" },
 *     { label: "Option 2", value: "option2", disabled: true }
 *   ]}
 *   onChange={handleChange}
 * />
 * ```
 */
export const RadioGroup = <T extends string>({
  options,
  onChange,
  className,
  intent,
  direction = "column",
  ...props
}: RadioGroupProps<T>) => (
  <RadioGroupPrimitive.Root
    data-slot="radio-group"
    className={cn(
      "flex gap-x-4 gap-y-2",
      direction === "column" ? "flex-col" : "flex-wrap",
      className,
    )}
    onValueChange={(newValue) => onChange?.(newValue as T)}
    {...props}
  >
    {options.map(({ label, ...radioProps }) => (
      <SideLabel key={radioProps.value} label={label}>
        <Radio intent={intent} {...radioProps} />
      </SideLabel>
    ))}
  </RadioGroupPrimitive.Root>
);
