//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

export declare function fetchBytes(
  url: string,
  options?: { readonly pause?: number; readonly timeout?: number },
): Promise<Uint8Array>;
