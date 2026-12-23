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

/** A DeviceDefinition, as the functions of this module take it. */
export type DeviceDefinition = ReadonlyFhirJson<R4.DeviceDefinition>;

/** The value of `DeviceDefinition.manufacturer[x]`, one of its alternatives. */
export type Manufacturer =
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const manufacturerAlternatives: readonly ChoiceAlternative[] = [
  ["string", "manufacturerString", true],
  ["Reference", "manufacturerReference", false],
];

/** Name of device manufacturer */
export const manufacturer = (
  deviceDefinition: ReadonlyFhirJson<R4.DeviceDefinition>,
): Manufacturer | undefined =>
  choiceValue(deviceDefinition, manufacturerAlternatives) as
    | Manufacturer
    | undefined;
