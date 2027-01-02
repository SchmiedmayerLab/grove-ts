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

/** A CodeSystem, as the functions of this module take it. */
export type CodeSystem = ReadonlyFhirJson<R4.CodeSystem>;

/** The value of `CodeSystem.concept.property.value[x]`, one of its alternatives. */
export type ConceptPropertyValue =
  | {
      readonly type: "code";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Coding"; readonly value: ReadonlyFhirJson<R4.Coding> }
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "integer";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "boolean";
      readonly value: boolean | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "decimal";
      readonly value: number | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const conceptPropertyValueAlternatives: readonly ChoiceAlternative[] = [
  ["code", "valueCode", true],
  ["Coding", "valueCoding", false],
  ["string", "valueString", true],
  ["integer", "valueInteger", true],
  ["boolean", "valueBoolean", true],
  ["dateTime", "valueDateTime", true],
  ["decimal", "valueDecimal", true],
];

/** Value of the property for this concept */
export const conceptPropertyValue = (
  codeSystemConceptProperty: ReadonlyFhirJson<R4.CodeSystemConceptProperty>,
): ConceptPropertyValue | undefined =>
  choiceValue(codeSystemConceptProperty, conceptPropertyValueAlternatives) as
    | ConceptPropertyValue
    | undefined;
