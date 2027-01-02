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

/** An AuditEvent, as the functions of this module take it. */
export type AuditEvent = ReadonlyFhirJson<R4.AuditEvent>;

/** The value of `AuditEvent.entity.detail.value[x]`, one of its alternatives. */
export type EntityDetailValue =
  | {
      readonly type: "string";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | {
      readonly type: "base64Binary";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const entityDetailValueAlternatives: readonly ChoiceAlternative[] = [
  ["string", "valueString", true],
  ["base64Binary", "valueBase64Binary", true],
];

/** Property value */
export const entityDetailValue = (
  auditEventEntityDetail: ReadonlyFhirJson<R4.AuditEventEntityDetail>,
): EntityDetailValue | undefined =>
  choiceValue(auditEventEntityDetail, entityDetailValueAlternatives) as
    | EntityDetailValue
    | undefined;
