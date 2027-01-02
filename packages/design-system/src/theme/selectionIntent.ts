//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { createContext, use } from "react";
import type { SelectionIntent } from "./intents";

/**
 * The `defaultIntent` of the nearest `GroveProvider`.
 */
export const DefaultIntentContext = createContext<SelectionIntent>("neutral");

/**
 * Returns the given intent, or the `defaultIntent` of the nearest `GroveProvider`.
 */
export const useSelectionIntent = (intent?: SelectionIntent | null) => {
  const defaultIntent = use(DefaultIntentContext);
  return intent ?? defaultIntent;
};
