//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

/** A total as unparsed data may carry it, without the elements FHIR requires. */
interface PartialTotal {
  readonly category?: ReadonlyFhirJson<R4.CodeableConcept>;
  readonly amount?: ReadonlyFhirJson<R4.Money>;
}

/** The amount of the first total whose category has a coding with `code`. */
export const totalByCategory = (
  explanation: ReadonlyFhirJson<R4.ExplanationOfBenefit>,
  code: string,
): number | undefined =>
  (explanation.total as readonly PartialTotal[] | undefined)?.find((total) =>
    (total.category?.coding ?? []).some((coding) => coding.code === code),
  )?.amount?.value;
