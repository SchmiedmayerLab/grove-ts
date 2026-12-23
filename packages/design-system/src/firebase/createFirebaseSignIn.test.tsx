//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { FirebaseError } from "firebase/app";
import {
  type Auth,
  type AuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { vitest } from "vitest";
import { SignInForm } from "@/molecules/SignInForm";
import {
  createFirebaseSignIn,
  mapFirebaseSignInError,
} from "./createFirebaseSignIn";

vitest.mock("firebase/auth");

const auth = {} as Auth;
const provider = { providerId: "google.com" } as AuthProvider;

describe("createFirebaseSignIn", () => {
  beforeEach(() => {
    vitest.resetAllMocks();
  });

  it("signs in with a popup of the selected provider", async () => {
    const { providers } = createFirebaseSignIn({
      auth,
      providers: [{ name: "Google", icon: "G", provider }],
    });

    expect(providers).toMatchObject([{ name: "Google", icon: "G" }]);
    await providers[0]?.signIn();
    expect(signInWithPopup).toHaveBeenCalledExactlyOnceWith(auth, provider);
  });

  it("signs in with email and password", async () => {
    const { onEmailPasswordSubmit } = createFirebaseSignIn({ auth });

    await onEmailPasswordSubmit?.({
      email: "example@example.com",
      password: "example1234",
    });

    expect(signInWithEmailAndPassword).toHaveBeenCalledExactlyOnceWith(
      auth,
      "example@example.com",
      "example1234",
    );
  });

  it("omits email and password when disabled", () => {
    expect(
      createFirebaseSignIn({ auth, enableEmailPassword: false })
        .onEmailPasswordSubmit,
    ).toBeUndefined();
  });

  it("shows no error in SignInForm when the user closes the popup", async () => {
    vitest
      .mocked(signInWithPopup)
      .mockRejectedValueOnce(new FirebaseError("auth/internal-error", "failed"))
      .mockRejectedValueOnce(
        new FirebaseError("auth/popup-closed-by-user", "closed"),
      );
    render(
      <SignInForm
        {...createFirebaseSignIn({
          auth,
          providers: [{ name: "Google", provider }],
        })}
      />,
    );
    const button = screen.getByRole("button", { name: "Sign in with Google" });

    fireEvent.click(button);
    expect(
      await screen.findByText(/Sign in error: auth\/internal-error/),
    ).toBeInTheDocument();

    fireEvent.click(button);
    await waitFor(() =>
      expect(screen.queryByText(/error/)).not.toBeInTheDocument(),
    );
    expect(signInWithPopup).toHaveBeenCalledTimes(2);
  });
});

describe("mapFirebaseSignInError", () => {
  it.each([
    ["auth/popup-closed-by-user", "cancelled"],
    ["auth/cancelled-popup-request", "cancelled"],
    ["auth/user-cancelled", "cancelled"],
    ["auth/invalid-credential", "invalidCredentials"],
    ["auth/user-not-found", "invalidCredentials"],
    ["auth/wrong-password", "invalidCredentials"],
    ["auth/too-many-requests", "unknown"],
  ])("maps %s to %s", (code, type) => {
    expect(mapFirebaseSignInError(new FirebaseError(code, "message"))).toEqual({
      type,
      code,
    });
  });

  it("does not expose details of other errors", () => {
    expect(mapFirebaseSignInError(new Error("Network error"))).toEqual({
      type: "unknown",
    });
  });
});
