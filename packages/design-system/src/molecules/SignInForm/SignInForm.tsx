//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { type ReactNode, useState } from "react";
import { Button, type ButtonProps } from "@/components/Button";
import { Separator, SeparatorText } from "@/components/Separator";
import { FormError } from "@/forms";
import { useGroveTranslations } from "@/messages/messages";
import { cn } from "@/utils/className";
import {
  EmailPasswordForm,
  type EmailPasswordCredentials,
} from "./EmailPasswordForm";
import { getSignInErrorMessage, type SignInError } from "./signInError";

export interface SignInProvider {
  /**
   * Name shown on the button. Must be unique among the providers.
   */
  name: string;
  icon?: Exclude<ReactNode, undefined>;
  /**
   * Starts the sign-in. The form shows an error when the returned promise rejects.
   */
  signIn: () => Promise<unknown>;
}

export interface SignInFormProps {
  /**
   * List of SSO providers.
   */
  providers?: SignInProvider[];
  /**
   * Signs in with email and password.
   * The form shows an error when the returned promise rejects.
   * The email and password fields are displayed only when this is provided.
   */
  onEmailPasswordSubmit?:
    | ((credentials: EmailPasswordCredentials) => Promise<unknown>)
    | undefined;
  /**
   * Describes an error of the authentication provider.
   * Without it, every failure is shown as an unknown error.
   */
  mapError?: (error: unknown) => SignInError;
  /**
   * Called with the original error of every failed attempt, except the ones the user cancelled.
   * Use it for logging.
   */
  onError?: (error: unknown) => void;
  className?: string;
  /**
   * Size of submit and SSO buttons.
   */
  buttonSize?: NonNullable<ButtonProps["size"]>;
}

const noProviders: SignInProvider[] = [];

const mapUnknownError = (): SignInError => ({ type: "unknown" });

/**
 * Sign-in form with SSO providers and an email and password form.
 * It does not depend on any authentication provider.
 *
 * Applications that use Firebase can get the props from `createFirebaseSignIn`,
 * exported from `@schmiedmayerlab/grove-design-system/firebase`.
 *
 * @example
 * ```tsx
 * <SignInForm
 *   providers={[{ name: "Stanford", signIn: () => signInWithStanford() }]}
 *   onEmailPasswordSubmit={({ email, password }) => signIn(email, password)}
 *   mapError={(error) => ({
 *     type: isWrongPassword(error) ? "invalidCredentials" : "unknown",
 *   })}
 *   onError={(error) => console.error("Sign-in failed", error)}
 * />
 * ```
 */
export const SignInForm = ({
  providers = noProviders,
  onEmailPasswordSubmit,
  mapError = mapUnknownError,
  onError,
  className,
  buttonSize = "default",
}: SignInFormProps) => {
  const [ssoFormError, setSsoFormError] = useState<string>();
  const t = useGroveTranslations();

  const handleError = (error: unknown) => {
    const signInError = mapError(error);
    if (signInError.type !== "cancelled") onError?.(error);
    return signInError;
  };

  const signInWithProvider = async (provider: SignInProvider) => {
    setSsoFormError(undefined);
    try {
      await provider.signIn();
    } catch (error) {
      const { type, code } = handleError(error);
      setSsoFormError(
        getSignInErrorMessage(
          // The user enters no credentials here, so the error code is more helpful than the message about wrong ones.
          { type: type === "invalidCredentials" ? "unknown" : type, code },
          t,
        ),
      );
    }
  };

  return (
    <div data-slot="sign-in-form" className={cn("grid gap-4", className)}>
      <h1 className="mb-4 text-center text-2xl font-bold">
        {t("signInForm.title")}
      </h1>
      <FormError formError={ssoFormError} />
      {providers.map((provider) => (
        <Button
          key={provider.name}
          variant="outlineBg"
          size={buttonSize}
          onClick={() => signInWithProvider(provider)}
        >
          {provider.icon ? (
            <span className={cn("flex", buttonSize === "lg" ? "h-8" : "h-6")}>
              {provider.icon}
            </span>
          ) : null}
          {t("signInForm.provider", { provider: provider.name })}
        </Button>
      ))}
      {onEmailPasswordSubmit && (
        <>
          {providers.length > 0 && (
            <Separator className="my-5">
              <SeparatorText>{t("signInForm.separator")}</SeparatorText>
            </Separator>
          )}
          <EmailPasswordForm
            onSubmit={onEmailPasswordSubmit}
            handleError={handleError}
            buttonSize={buttonSize}
          />
        </>
      )}
    </div>
  );
};
