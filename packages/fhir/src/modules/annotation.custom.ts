//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

/** The text of each annotation that has one, in order. */
export const texts = (
  notes: ReadonlyArray<ReadonlyFhirJson<R4.Annotation>> | undefined,
): readonly string[] =>
  (notes ?? []).flatMap((note) => (note.text === undefined ? [] : [note.text]));
