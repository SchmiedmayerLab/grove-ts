//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { FirebaseError } from "firebase/app";
import type { Auth, signInWithEmailAndPassword } from "firebase/auth";
import { useMemo } from "react";
import { z } from "zod";
import { Button, type ButtonProps } from "@/components/Button";
import { Input } from "@/components/Input";
import { Field, useForm, FormError } from "@/forms";
import {
  type GroveTranslator,
  useGroveTranslations,
} from "@/messages/messages";

const createFormSchema = (t: GroveTranslator) =>
  z.object({
    email: z.string().min(1, t("signInForm.emailRequired")),
    password: z.string().min(1, t("signInForm.passwordRequired")),
  });

interface EmailPasswordFormProps {
  /**
   * Firebase's Auth object.
   */
  auth: Auth;
  /**
   * Firebase's signInWithEmailAndPassword function.
   */
  signInWithEmailAndPassword: typeof signInWithEmailAndPassword;
  /**
   * Size of the submit button.
   */
  buttonSize?: NonNullable<ButtonProps["size"]>;
}

/**
 *
 */
export const EmailPasswordForm = ({
  auth,
  signInWithEmailAndPassword,
  buttonSize = "default",
}: EmailPasswordFormProps) => {
  const t = useGroveTranslations();
  const formSchema = useMemo(() => createFormSchema(t), [t]);
  const form = useForm({
    formSchema,
    defaultValues: { email: "", password: "" },
  });

  const handleSubmit = form.handleSubmit(async ({ email, password }) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      if (
        error instanceof FirebaseError &&
        [
          "auth/invalid-credential",
          "auth/user-not-found",
          "auth/wrong-password",
        ].includes(error.code)
      ) {
        form.setFormError(t("signInForm.invalidCredentialsError"));
      } else if (error instanceof FirebaseError) {
        form.setFormError(t("signInForm.firebaseError", { code: error.code }));
      } else {
        form.setFormError(t("signInForm.unknownError"));
      }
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
