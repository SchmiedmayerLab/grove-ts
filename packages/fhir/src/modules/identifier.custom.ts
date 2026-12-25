//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { type CodingFilter, matches } from "./coding.custom.js";

type IdentifierJson = ReadonlyFhirJson<R4.Identifier>;

/** Anything that carries identifiers, such as most resources. */
export interface IdentifierOwner {
  readonly identifier?: readonly IdentifierJson[] | undefined;
}

/** The first identifier from `system`. */
export const bySystem = (
  owner: IdentifierOwner,
  system: string,
): IdentifierJson | undefined =>
  owner.identifier?.find((identifier) => identifier.system === system);

/** Every identifier from `system`. */
export const allBySystem = (
  owner: IdentifierOwner,
  system: string,
): readonly IdentifierJson[] =>
  (owner.identifier ?? []).filter((identifier) => identifier.system === system);

/** The first identifier whose type has a coding that matches `type`. */
export const byType = (
  owner: IdentifierOwner,
  type: CodingFilter,
): IdentifierJson | undefined =>
  owner.identifier?.find((identifier) =>
    (identifier.type?.coding ?? []).some((coding) => matches(coding, type)),
  );

/** Every identifier whose type has a coding that matches `type`. */
export const allByType = (
  owner: IdentifierOwner,
  type: CodingFilter,
): readonly IdentifierJson[] =>
  (owner.identifier ?? []).filter((identifier) =>
    (identifier.type?.coding ?? []).some((coding) => matches(coding, type)),
  );
