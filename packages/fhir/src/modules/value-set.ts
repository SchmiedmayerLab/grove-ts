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

/** A ValueSet, as the functions of this module take it. */
export type ValueSet = ReadonlyFhirJson<R4.ValueSet>;

/** The value of `ValueSet.expansion.parameter.value[x]`, one of its alternatives. */
export type ExpansionParameterValue =
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "decimal";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "uri";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "code";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const expansionParameterValueAlternatives: readonly ChoiceAlternative[] = [
  ["string", "valueString", true],
  ["boolean", "valueBoolean", true],
  ["integer", "valueInteger", true],
  ["decimal", "valueDecimal", true],
  ["uri", "valueUri", true],
  ["code", "valueCode", true],
  ["dateTime", "valueDateTime", true],
];

/** Value of the named parameter */
export const expansionParameterValue = (
  valueSetExpansionParameter: ReadonlyFhirJson<R4.ValueSetExpansionParameter>,
): ExpansionParameterValue | undefined =>
  choiceValue(
    valueSetExpansionParameter,
    expansionParameterValueAlternatives,
  ) as ExpansionParameterValue | undefined;
