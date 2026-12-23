//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type reactPlugin from "@eslint-react/eslint-plugin";
import { loadInstalledPackage, loadOptionalPackage } from "../optionalPackages";

type EslintReactPlugin = typeof reactPlugin;

const name = "@eslint-react/eslint-plugin";

/**
 * Loads @eslint-react for the React configurations.
 * It is an optional peer dependency, so the Node configurations work without it.
 */
export const loadReactPlugin = (): EslintReactPlugin =>
  (
    loadOptionalPackage(
      name,
      `The React ESLint configurations need ${name}, which is an optional peer dependency of @schmiedmayerlab/grove-configurations. ` +
        "Install it, or use the Node configuration.",
    ).module as { default: EslintReactPlugin }
  ).default;

/**
 * Loads @eslint-react if the project installed it, and returns `undefined` otherwise.
 */
export const loadInstalledReactPlugin = (): EslintReactPlugin | undefined =>
  (loadInstalledPackage(name) as { default: EslintReactPlugin } | undefined)
    ?.default;
