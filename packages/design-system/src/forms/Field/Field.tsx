//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { ReactElement, ReactNode } from "react";
import {
  Controller,
  type ControllerFieldState,
  type ControllerProps,
  type ControllerRenderProps,
  type ErrorOption,
  type FieldPath,
  type FieldValues,
  type GlobalError,
  type UseFormStateReturn,
} from "react-hook-form";
import { Error } from "@/components/Error";
import { Label, LabelContainer } from "@/components/Label";
import { FieldTooltip } from "./FieldTooltip";

export type FieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
> = Omit<ControllerProps<TFieldValues, TName, TTransformedValues>, "render"> & {
  /**
   * Render function that receives field state and props and renders form input element.
   */
  render: ({
    field,
    fieldState,
    formState,
  }: {
    field: ControllerRenderProps<TFieldValues, TName> & {
      id: string;
      "aria-invalid": boolean;
      "aria-errormessage": string;
      "aria-describedby": string | undefined;
      "aria-labelledby": string | undefined;
    };
    fieldState: ControllerFieldState;
    formState: UseFormStateReturn<TFieldValues>;
  }) => ReactElement;
  /**
   * Label text for the field
   */
  label?: ReactNode;
  /**
   * Help text rendered under the label.
   * The control is described by it through `aria-describedby`.
   */
  description?: ReactNode;
  /**
   * Id of the control.
   * The label, description, and error derive their ids from it.
   * Set it when two mounted forms share a field name, so their ids do not collide.
   *
   * @default name
   */
  id?: string;
  className?: string;
  /**
   * Controls handling of empty error messages.
   * When false (default), an empty {@link Error} element is rendered to maintain a standard gap between form fields.
   * When true, the empty error element is not rendered and this additional spacing is removed.
   * For more details, refer to the {@link ErrorProps#checkEmpty|checkEmpty} property of the {@link Error} component.
   */
  checkEmptyError?: boolean;
  /**
   * Custom error message
   */
  error?: ErrorOption | GlobalError;
  /**
   * Tooltip content on top of the field, helpful for explaining details.
   */
  tooltip?: ReactNode;
};

/**
 * A form field component that integrates with [React Hook Form](https://react-hook-form.com/).
 * Provides consistent field rendering with label, error handling, and accessibility features.
 *
 * Features:
 * - Automatic error handling
 * - Label integration
 * - Description and tooltip support
 * - Accessibility attributes
 * - Empty state checking
 *
 * The `field` object passed to `render` carries the accessibility attributes of the control:
 * `id` for the label, `aria-labelledby` for group controls such as `RadioGroup` and `CheckboxGroup` that a label cannot name,
 * `aria-describedby` for the description and the error, and `aria-invalid` and `aria-errormessage` for the error.
 * Spread it on the control, or pass the attributes one by one to controls that do not accept every key.
 * The error is announced by screen readers when it appears.
 *
 * @example
 * ```tsx
 * const form = useForm({ formSchema });
 * <Field
 *   control={form.control}
 *   name="email"
 *   label="Email"
 *   description="We send the study reminders to this address."
 *   render={({ field }) => (
 *     <Input {...field} type="email" />
 *   )}
 * />
 * ```
 */
export const Field = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
  TTransformedValues = TFieldValues,
>({
  label,
  description,
  id: idProp,
  name,
  className,
  checkEmptyError,
  render,
  error: errorProp,
  tooltip,
  ...props
}: FieldProps<TFieldValues, TName, TTransformedValues>) => {
  const id = idProp ?? name;
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;
  return (
    <Controller<TFieldValues, TName, TTransformedValues>
      {...props}
      name={name}
      render={(states) => {
        const error = errorProp ?? states.fieldState.error;
        const describedBy = [
          description ? descriptionId : null,
          error?.message ? errorId : null,
        ].filter(Boolean);
        const fieldProps = {
          ...states.field,
          id,
          "aria-errormessage": error ? errorId : "",
          "aria-invalid": !!error,
          "aria-describedby":
            describedBy.length > 0 ? describedBy.join(" ") : undefined,
          "aria-labelledby": label ? labelId : undefined,
        };
        return (
          <div className={className}>
            {tooltip || label ? (
              <LabelContainer>
                {label ? (
                  <Label id={labelId} htmlFor={id}>
                    {label}
                  </Label>
                ) : null}
                {tooltip ? (
                  <FieldTooltip tooltip={tooltip} label={label} id={id} />
                ) : null}
              </LabelContainer>
            ) : null}
            {description ? (
              <p
                data-slot="field-description"
                id={descriptionId}
                className="text-foreground-muted mb-2 text-sm"
              >
                {description}
              </p>
            ) : null}
            {render({
              ...states,
              field: fieldProps,
            })}
            <Error id={errorId} checkEmpty={checkEmptyError}>
              {error?.message}
            </Error>
          </div>
        );
      }}
    />
  );
};
