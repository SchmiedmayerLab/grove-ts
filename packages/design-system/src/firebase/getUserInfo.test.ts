//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { User } from "firebase/auth";
import { getUserInfo } from "./getUserInfo";

describe("getUserInfo", () => {
  it("keeps only the user info properties", () => {
    const userInfo = {
      displayName: "John Doe",
      email: "john@example.com",
      phoneNumber: null,
      photoURL: null,
      providerId: "google.com",
      uid: "1234-5678",
    };

    expect(getUserInfo({ ...userInfo, refreshToken: "token" } as User)).toEqual(
      userInfo,
    );
  });
});
