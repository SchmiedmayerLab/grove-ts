//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

export type ConversionErrorCode = "invalid-configuration" | "invalid-payload";

/**
 * Why a conversion was refused.
 *
 * `invalid-configuration` names a fault every record would repeat, `invalid-payload` one in this
 * record. The message names the member, never its value.
 */
export class ConversionError extends Error {
  readonly code: ConversionErrorCode;
  readonly path: string;

  constructor(code: ConversionErrorCode, path: string, problem: string) {
    super(`${path} ${problem}`);
    this.name = "ConversionError";
    this.code = code;
    this.path = path;
  }
}

/** Returns non-blank text without lone surrogates, which UTF-8 would silently replace. */
export const requireText = (
  code: ConversionErrorCode,
  path: string,
  value: unknown,
): string => {
  if (
    typeof value !== "string" ||
    value.trim() === "" ||
    !value.isWellFormed()
  ) {
    throw new ConversionError(code, path, "must be non-blank Unicode text.");
  }
  return value;
};
