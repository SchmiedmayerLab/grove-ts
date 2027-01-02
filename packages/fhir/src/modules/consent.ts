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

/** A Consent, as the functions of this module take it. */
export type Consent = ReadonlyFhirJson<R4.Consent>;

/** The value of `Consent.source[x]`, one of its alternatives. */
export type Source =
  | {
      readonly type: "Attachment";
      readonly value: ReadonlyFhirJson<R4.Attachment>;
    }
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    };

const sourceAlternatives: readonly ChoiceAlternative[] = [
  ["Attachment", "sourceAttachment", false],
  ["Reference", "sourceReference", false],
];

/** Source from which this consent is taken */
export const source = (
  consent: ReadonlyFhirJson<R4.Consent>,
): Source | undefined =>
  choiceValue(consent, sourceAlternatives) as Source | undefined;
