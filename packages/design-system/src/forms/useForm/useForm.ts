//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback } from "react";
import {
  type DeepRequired,
  type GlobalError,
  type FieldErrorsImpl,
  useForm as useFormHook,
  type UseFormProps,
  type UseFormReturn,
  type UseFormSetError,
} from "react-hook-form";
import type { z } from "zod";
import { useGroveTranslations } from "@/messages/messages";
import { parseUnknownError } from "@/utils/query";

type FieldValues = Record<string, unknown>;

type ErrorsObject<TFieldValues extends FieldValues> = Partial<
  FieldErrorsImpl<DeepRequired<TFieldValues>>
>;

/**
 * Custom error class for form validation errors.
 * Extends Error to include field-specific error information.
 */
class ValidationError<
  TFieldValues extends FieldValues = FieldValues,
> extends Error {
  fieldErrors: ErrorsObject<TFieldValues>;
  constructor(fieldErrors: ErrorsObject<TFieldValues>) {
    super("Form validation field when submitting");
    this.fieldErrors = fieldErrors;
  }
}

// The return type is spelled out, because react-hook-form exports a FormState component under the name of its FormState type.
// An inferred return type would need that type, and the declaration build cannot name it.
type UseFormResult<
  Input extends FieldValues,
  Context,
  Output extends FieldValues,
> = UseFormReturn<Input, Context, Output> & {
  submitAsync: () => Promise<Output>;
  formError: (Record<string, GlobalError> & GlobalError) | undefined;
  setFormError: (
    error: unknown,
    options?: Parameters<UseFormSetError<Input>>[2],
  ) => void;
  isSubmitDisabled: boolean;
};

/**
 * Enhanced version of [react-hook-form's useForm](https://react-hook-form.com/docs/useform).
 * Provides Zod schema validation and additional utilities for form handling.
 *
 * Features:
 * - Zod schema validation
 * - Form-level error handling
 * - Async submission handling
 * - Submit button state management
 *
 * @example
 * ```tsx
 * const form = useForm({
 *   formSchema: z.object({
 *     email: z.email(),
 *     password: z.string().min(8)
 *   })
 * });
 * ```
 */
export const useForm = <
  Input extends FieldValues,
  Output extends FieldValues,
  Context,
>({
  formSchema,
  ...props
}: UseFormProps<Input, Context, Output> & {
  formSchema: z.ZodType<Output, Input>;
}): UseFormResult<Input, Context, Output> => {
  const t = useGroveTranslations();
  const form = useFormHook<Input, Context, Output>({
    resolver: zodResolver<Input, Context, Output>(formSchema),
    ...props,
  });

  const {
    formState: { isValid, isDirty, errors },
    setError,
  } = form;

  /**
   * Function to get form's data, but only if it actually passes validation.
   * Useful when needed to combine multiple useForms into one.
   * Prevents callback hell and wrong execution flow if one of forms is not valid.
   */
  const submitAsync = () =>
    new Promise<Output>((resolve, reject) => {
      void form.handleSubmit(
        (data) => {
          resolve(data);
        },
        (errorFields) => {
          const error = new ValidationError(errorFields);
          reject(error);
        },
      )();
    });

  /**
   * Utility that helps to handle form errors.
   * Respects form state, resets on submitting.
   * Handles both known string errors and unknown error objects.
   */
  const setFormError = useCallback(
    (error: unknown, options?: Parameters<typeof setError>[2]) => {
      const errorValue = {
        message: parseUnknownError(error, t("form.unknownError")),
      };
      setError("root", errorValue, options);
    },
    [setError, t],
  );

  /**
   * Wraps react-hook-form's handleSubmit to automatically set form errors for caught exceptions.
   * This adds error handling without requiring try/catch blocks in form handlers.
   * The returned function resolves to the handler's result, or to `undefined` when validation or the handler fails.
   */
  const handleSubmit: (typeof form)["handleSubmit"] = (
    successHandler,
    negativeHandler,
  ) =>
    form.handleSubmit(async (...args) => {
      try {
        return await successHandler(...args);
      } catch (error) {
        setFormError(error);
        return undefined;
      }
    }, negativeHandler);

  const formError = errors.root;

  const isSubmitDisabled = !isValid || !isDirty;

  return {
    ...form,
    submitAsync,
    formError,
    setFormError,
    isSubmitDisabled,
    handleSubmit,
  };
};
