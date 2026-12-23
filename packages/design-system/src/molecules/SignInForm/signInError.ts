//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { GroveTranslator } from "@/messages/messages";

/**
 * Failed sign-in attempt, described independently of the authentication provider.
 */
export interface SignInError {
  /**
   * - `cancelled`: the user abandoned the attempt, so the form shows no error.
   * - `invalidCredentials`: the email or password is wrong.
   * - `unknown`: any other failure.
   */
  type: "cancelled" | "invalidCredentials" | "unknown";
  /**
   * Error code of the authentication provider, shown to the user to help with support requests.
   */
  code?: string;
}

export const getSignInErrorMessage = (
  { type, code }: SignInError,
  t: GroveTranslator,
) => {
  if (type === "cancelled") return undefined;
  if (type === "invalidCredentials") {
    return t("signInForm.invalidCredentialsError");
  }
  return code
    ? t("signInForm.errorWithCode", { code })
    : t("signInForm.unknownError");
};
