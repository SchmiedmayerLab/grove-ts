//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { vitest } from "vitest";
import { SignInForm, type SignInFormProps } from "./SignInForm";

const credentials = { email: "example@example.com", password: "example1234" };

const getSsoButton = () =>
  screen.getByRole("button", { name: "Sign in with Lorem" });

const submitCredentials = async () => {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Email"), credentials.email);
  await user.type(screen.getByLabelText("Password"), credentials.password);
  await user.click(screen.getByRole("button", { name: "Sign In" }));
};

const getProviders = (signIn: () => Promise<unknown>) => [
  { name: "Lorem", signIn },
];

describe("SignInForm", () => {
  it("renders only the title without providers and email password", () => {
    render(<SignInForm />);

    expect(
      screen.getByRole("heading", { name: "Sign In" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });

  it("renders separator only if has providers and email password", () => {
    const onEmailPasswordSubmit = vitest.fn();
    const { rerender } = render(
      <SignInForm onEmailPasswordSubmit={onEmailPasswordSubmit} />,
    );
    expect(screen.queryByText("or")).not.toBeInTheDocument();

    rerender(
      <SignInForm
        providers={getProviders(vitest.fn())}
        onEmailPasswordSubmit={onEmailPasswordSubmit}
      />,
    );
    expect(screen.getByText("or")).toBeInTheDocument();
  });

  it("renders icons", () => {
    render(
      <SignInForm
        providers={[
          {
            name: "Lorem",
            signIn: vitest.fn(),
            icon: <span data-testid="icon" />,
          },
        ]}
        buttonSize="lg"
      />,
    );

    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  describe("SSO", () => {
    const failWith = async (props: SignInFormProps = {}) => {
      const error = new Error("Network error");
      const onError = vitest.fn();
      const signIn = vitest.fn().mockRejectedValue(error);
      render(
        <SignInForm
          providers={getProviders(signIn)}
          onError={onError}
          {...props}
        />,
      );
      fireEvent.click(getSsoButton());
      await waitFor(() => expect(signIn).toHaveBeenCalledOnce());
      return { error, onError };
    };

    it("calls provider's signIn", () => {
      const signIn = vitest.fn(() => Promise.resolve());
      render(<SignInForm providers={getProviders(signIn)} />);

      fireEvent.click(getSsoButton());

      expect(signIn).toHaveBeenCalledOnce();
    });

    it("shows unknown error by default and reports the original error", async () => {
      const { error, onError } = await failWith();

      expect(await screen.findByText(/Unknown error/)).toBeInTheDocument();
      expect(onError).toHaveBeenCalledExactlyOnceWith(error);
    });

    it.each(["unknown", "invalidCredentials"] as const)(
      "shows the error code for %s errors",
      async (type) => {
        await failWith({ mapError: () => ({ type, code: "some-code" }) });

        expect(
          await screen.findByText(
            "Sign in error: some-code. Please try again.",
          ),
        ).toBeInTheDocument();
      },
    );

    it("clears the previous error and stays silent when the user cancels", async () => {
      const signIn = vitest
        .fn()
        .mockRejectedValueOnce(new Error("failed"))
        .mockRejectedValueOnce(new Error("cancelled"));
      const onError = vitest.fn();
      render(
        <SignInForm
          providers={getProviders(signIn)}
          mapError={(error) => ({
            type:
              (error as Error).message === "cancelled"
                ? "cancelled"
                : "unknown",
          })}
          onError={onError}
        />,
      );

      fireEvent.click(getSsoButton());
      expect(await screen.findByText(/Unknown error/)).toBeInTheDocument();

      fireEvent.click(getSsoButton());
      await waitFor(() =>
        expect(screen.queryByText(/error/)).not.toBeInTheDocument(),
      );
      expect(signIn).toHaveBeenCalledTimes(2);
      expect(onError).toHaveBeenCalledOnce();
    });
  });

  describe("email and password", () => {
    it("submits credentials", async () => {
      const onEmailPasswordSubmit = vitest.fn(() => Promise.resolve());
      render(<SignInForm onEmailPasswordSubmit={onEmailPasswordSubmit} />);

      await submitCredentials();

      expect(onEmailPasswordSubmit).toHaveBeenCalledExactlyOnceWith(
        credentials,
      );
    });

    it("validates against empty values", async () => {
      const onEmailPasswordSubmit = vitest.fn();
      render(<SignInForm onEmailPasswordSubmit={onEmailPasswordSubmit} />);

      await userEvent.click(screen.getByRole("button", { name: "Sign In" }));

      expect(screen.getByLabelText("Email")).toHaveAccessibleErrorMessage(
        "Email is required",
      );
      expect(screen.getByLabelText("Password")).toHaveAccessibleErrorMessage(
        "Password is required",
      );
      expect(onEmailPasswordSubmit).not.toHaveBeenCalled();
    });

    it.each([
      {
        signInError: { type: "invalidCredentials", code: "some-code" },
        message: "Provided credentials are wrong. Please try again.",
      },
      {
        signInError: { type: "unknown", code: "some-code" },
        message: "Sign in error: some-code. Please try again.",
      },
      {
        signInError: { type: "unknown" },
        message: "Unknown error. Please try again.",
      },
    ] as const)(
      "shows '$message' and reports the original error",
      async ({ signInError, message }) => {
        const error = new Error("failed");
        const onError = vitest.fn();
        render(
          <SignInForm
            onEmailPasswordSubmit={() => Promise.reject(error)}
            mapError={() => signInError}
            onError={onError}
          />,
        );

        await submitCredentials();

        expect(await screen.findByText(message)).toBeInTheDocument();
        expect(onError).toHaveBeenCalledExactlyOnceWith(error);
      },
    );

    it("shows no error when the user cancels", async () => {
      const onEmailPasswordSubmit = vitest.fn(() =>
        Promise.reject(new Error("cancelled")),
      );
      render(
        <SignInForm
          onEmailPasswordSubmit={onEmailPasswordSubmit}
          mapError={() => ({ type: "cancelled" })}
        />,
      );

      await submitCredentials();

      expect(onEmailPasswordSubmit).toHaveBeenCalledOnce();
      expect(screen.queryByText(/try again/)).not.toBeInTheDocument();
    });
  });
});
