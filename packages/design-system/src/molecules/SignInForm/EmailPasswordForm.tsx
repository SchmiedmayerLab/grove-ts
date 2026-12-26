//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { useMemo } from "react";
import { z } from "zod";
import { Button, type ButtonProps } from "@/components/Button";
import { Input } from "@/components/Input";
import { Field, FormError, useForm } from "@/forms";
import {
  type GroveTranslator,
  useGroveTranslations,
} from "@/messages/messages";
import { getSignInErrorMessage, type SignInError } from "./signInError";

const createFormSchema = (t: GroveTranslator) =>
  z.object({
    email: z.string().min(1, t("signInForm.emailRequired")),
    password: z.string().min(1, t("signInForm.passwordRequired")),
  });

export interface EmailPasswordCredentials {
  email: string;
  password: string;
}

interface EmailPasswordFormProps {
  onSubmit: (credentials: EmailPasswordCredentials) => Promise<unknown>;
  handleError: (error: unknown) => SignInError;
  buttonSize: NonNullable<ButtonProps["size"]>;
}

export const EmailPasswordForm = ({
  onSubmit,
  handleError,
  buttonSize,
}: EmailPasswordFormProps) => {
  const t = useGroveTranslations();
  const formSchema = useMemo(() => createFormSchema(t), [t]);
  const form = useForm({
    formSchema,
    defaultValues: { email: "", password: "" },
  });

  const handleSubmit = form.handleSubmit(async (credentials) => {
    try {
      await onSubmit(credentials);
    } catch (error) {
      const message = getSignInErrorMessage(handleError(error), t);
      if (message) form.setFormError(message);
    }
  });

  return (
    <form className="grid" onSubmit={handleSubmit}>
      <FormError formError={form.formError} />
      <Field
        control={form.control}
        name="email"
        label={t("signInForm.email")}
        render={({ field }) => (
          <Input type="email" placeholder="mail@example.com" {...field} />
        )}
      />
      <Field
        control={form.control}
        name="password"
        label={t("signInForm.password")}
        render={({ field }) => <Input type="password" {...field} />}
      />
      <Button
        type="submit"
        size={buttonSize}
        isPending={form.formState.isSubmitting}
      >
        {t("signInForm.submit")}
      </Button>
    </form>
  );
};
