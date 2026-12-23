//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

// Generated files are formatted with the repository's own oxfmt configuration, so `oxfmt` never
// rewrites a generated file out from under its generator and breaks the parity checks.

import { format } from "oxfmt";
import repositoryConfig from "../../../oxfmt.config.mts";

// `ignorePatterns` selects files for the command line and is no formatting option.
const { ignorePatterns: _ignorePatterns, ...formatOptions } = repositoryConfig;

/** Formats `sourceText` as the repository formats `fileName`, whose extension selects the language. */
export const formatSource = async (fileName, sourceText) => {
  const { code, errors } = await format(fileName, sourceText, formatOptions);
  if (errors.length > 0) {
    throw new Error(
      `Could not format ${fileName}: ${errors.map((error) => error.message).join("; ")}`,
    );
  }
  return code;
};
