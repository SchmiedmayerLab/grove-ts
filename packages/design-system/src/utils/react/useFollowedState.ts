//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { isUndefined } from "es-toolkit";
import { useState } from "react";

/**
 * State of a component value that a parent can control, for inputs that are used both ways.
 *
 * - Without a value from the parent, the component keeps its own state, which starts at `defaultValue`.
 * - A value from the parent is shown as it is, so a parent that rejects a change keeps its value.
 * - Every change of the value from the parent replaces the own state, also a change to `undefined`.
 *   So a form that resets a field to `undefined` clears the input,
 *   which `useControllableState` does not do: it falls back to the last uncontrolled value.
 *
 * @param value - The value from the parent, `undefined` when the parent does not control it
 * @param defaultValue - The initial own state
 * @param isEqual - Decides whether the value from the parent changed, by default with `Object.is`
 * @returns The value to show, `undefined` when there is none, and a setter for the own state
 *
 * @internal
 */
export const useFollowedState = <T extends string | readonly string[] | null>({
  value,
  defaultValue,
  isEqual = Object.is,
}: {
  value: T | undefined;
  defaultValue: T | undefined;
  isEqual?: (a: T | undefined, b: T | undefined) => boolean;
}) => {
  const [state, setState] = useState(() =>
    isUndefined(value) ? defaultValue : value,
  );
  const [previousValue, setPreviousValue] = useState(value);

  // Adjusts the state while rendering, so the stale state is never shown.
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  if (!isEqual(value, previousValue)) {
    setPreviousValue(value);
    setState(value);
  }

  return [isUndefined(value) ? state : value, setState] as const;
};
