//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Connects Grove components to Firebase Authentication.
 * This entry point requires the optional `firebase` peer dependency.
 * The root entry point does not export it, so applications without Firebase never load it.
 * @packageDocumentation
 */
export * from "./createFirebaseSignIn";
export * from "./getUserInfo";
export * from "./useAuthUser";
