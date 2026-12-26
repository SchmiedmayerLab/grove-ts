//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { FirebaseError } from "firebase/app";
import {
  type Auth,
  type AuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import type {
  SignInError,
  SignInFormProps,
  SignInProvider,
} from "@/molecules/SignInForm";

const cancelledCodes = new Set([
  "auth/popup-closed-by-user",
  // Firebase rejects the pending popup with this code when the user opens another one.
  "auth/cancelled-popup-request",
  "auth/user-cancelled",
]);

const invalidCredentialsCodes = new Set([
  "auth/invalid-credential",
  "auth/user-not-found",
  "auth/wrong-password",
]);

/**
 * Describes a Firebase error for the `mapError` property of `SignInForm`.
 */
export const mapFirebaseSignInError = (error: unknown): SignInError => {
  if (!(error instanceof FirebaseError)) return { type: "unknown" };
  const { code } = error;
  if (cancelledCodes.has(code)) return { type: "cancelled", code };
  if (invalidCredentialsCodes.has(code)) {
    return { type: "invalidCredentials", code };
  }
  return { type: "unknown", code };
};

export interface FirebaseSignInProvider extends Pick<
  SignInProvider,
  "name" | "icon"
> {
  /**
   * Firebase's provider, for example an instance of `GoogleAuthProvider`.
   */
  provider: AuthProvider;
}

export interface FirebaseSignInOptions {
  /**
   * Firebase's Auth object.
   */
  auth: Auth;
  /**
   * List of SSO providers. The user signs in with them in a popup.
   */
  providers?: FirebaseSignInProvider[];
  /**
   * If false, the email/password form will not be displayed.
   * Can be used for showing email/password form just for dev environments.
   *
   * @default true
   */
  enableEmailPassword?: boolean;
}

/**
 * Creates the `SignInForm` props that sign the user in with Firebase.
 *
 * @example
 * ```tsx
 * import { createFirebaseSignIn } from "@schmiedmayerlab/grove-design-system/firebase";
 * import { SignInForm } from "@schmiedmayerlab/grove-design-system/molecules/SignInForm";
 *
 * const firebaseSignIn = createFirebaseSignIn({
 *   auth,
 *   providers: [{ name: "Google", provider: new GoogleAuthProvider() }],
 * });
 *
 * const SignIn = () => <SignInForm {...firebaseSignIn} />;
 * ```
 */
export const createFirebaseSignIn = ({
  auth,
  providers = [],
  enableEmailPassword = true,
}: FirebaseSignInOptions) =>
  ({
    providers: providers.map(({ provider, ...rest }) => ({
      ...rest,
      signIn: () => signInWithPopup(auth, provider),
    })),
    onEmailPasswordSubmit: enableEmailPassword
      ? ({ email, password }) =>
          signInWithEmailAndPassword(auth, email, password)
      : undefined,
    mapError: mapFirebaseSignInError,
  }) satisfies SignInFormProps;
