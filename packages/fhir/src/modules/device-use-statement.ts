//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:modules` after changing the generator or a custom module.
//

import type * as R4 from "fhir/r4.js";
import { type ChoiceAlternative, choiceValue } from "../support/choice.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

/** A DeviceUseStatement, as the functions of this module take it. */
export type DeviceUseStatement = ReadonlyFhirJson<R4.DeviceUseStatement>;

/** The value of `DeviceUseStatement.timing[x]`, one of its alternatives. */
export type Timing =
  | { readonly type: "Timing"; readonly value: ReadonlyFhirJson<R4.Timing> }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const timingAlternatives: readonly ChoiceAlternative[] = [
  ["Timing", "timingTiming", false],
  ["Period", "timingPeriod", false],
  ["dateTime", "timingDateTime", true],
];

/** How often the device was used */
export const timing = (
  deviceUseStatement: ReadonlyFhirJson<R4.DeviceUseStatement>,
): Timing | undefined =>
  choiceValue(deviceUseStatement, timingAlternatives) as Timing | undefined;
