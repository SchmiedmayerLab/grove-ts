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

/** A MedicinalProductAuthorization, as the functions of this module take it. */
export type MedicinalProductAuthorization =
  ReadonlyFhirJson<R4.MedicinalProductAuthorization>;

/** The value of `MedicinalProductAuthorization.procedure.date[x]`, one of its alternatives. */
export type ProcedureDate =
  | { readonly type: "Period"; readonly value: ReadonlyFhirJson<R4.Period> }
  | {
      readonly type: "dateTime";
      readonly value: string | undefined;
      readonly element: ReadonlyFhirJson<R4.Element> | undefined;
    };

const procedureDateAlternatives: readonly ChoiceAlternative[] = [
  ["Period", "datePeriod", false],
  ["dateTime", "dateDateTime", true],
];

/** Date of procedure */
export const procedureDate = (
  medicinalProductAuthorizationProcedure: ReadonlyFhirJson<R4.MedicinalProductAuthorizationProcedure>,
): ProcedureDate | undefined =>
  choiceValue(
    medicinalProductAuthorizationProcedure,
    procedureDateAlternatives,
  ) as ProcedureDate | undefined;
