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

/** A DiagnosticReport, as the functions of this module take it. */
export type DiagnosticReport = ReadonlyFhirJson<R4.DiagnosticReport>;

/** The value of `DiagnosticReport.effective[x]`, one of its alternatives. */
export type Effective =
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    }
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> };

const effectiveAlternatives: readonly ChoiceAlternative[] = [
  ["dateTime", "effectiveDateTime", true],
  ["Period", "effectivePeriod", false],
];

/** Clinically relevant time/time-period for report */
export const effective = (
  diagnosticReport: ReadonlyFhirJson<R4.DiagnosticReport>,
): Effective | undefined =>
  choiceValue(diagnosticReport, effectiveAlternatives) as Effective | undefined;
