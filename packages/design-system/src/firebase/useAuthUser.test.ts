//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { act, renderHook } from "@testing-library/react";
import {
  type Auth,
  type NextOrObserver,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { useAuthUser } from "./useAuthUser";

vi.mock("firebase/auth");

const auth = {} as Auth;
const user = { uid: "1234-5678" } as User;

describe("useAuthUser", () => {
  it("follows the authentication state until it unmounts", () => {
    const unsubscribe = vi.fn();
    let notify: NextOrObserver<User> | undefined;
    vi.mocked(onAuthStateChanged).mockImplementation((_, observer) => {
      notify = observer;
      return unsubscribe;
    });
    const changeUser = (value: User | null) =>
      act(() => {
        if (typeof notify === "function") notify(value);
      });

    const { result, unmount } = renderHook(() => useAuthUser(auth));
    expect(onAuthStateChanged).toHaveBeenCalledExactlyOnceWith(
      auth,
      expect.any(Function),
    );
    expect(result.current).toBeUndefined();

    changeUser(user);
    expect(result.current).toBe(user);

    changeUser(null);
    expect(result.current).toBeNull();

    expect(unsubscribe).not.toHaveBeenCalled();
    unmount();
    expect(unsubscribe).toHaveBeenCalledOnce();
  });
});
