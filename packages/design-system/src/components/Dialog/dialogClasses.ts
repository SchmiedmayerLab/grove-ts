//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Class names that Dialog and AlertDialog share.
 */
export const dialogClasses = {
  overlay: "animate-entrance-fade fixed inset-0 z-50 bg-black/20",
  content:
    "animate-entrance-fade-zoom bg-page fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-4 border p-6 shadow-lg sm:rounded-lg",
  title: "text-lg font-semibold",
  description: "text-foreground-muted text-sm",
} as const;
