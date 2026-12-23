//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import type {
  ContactPointSystem,
  ContactPointUse,
} from "../zod/r4/value-sets.generated.js";

type Point = ReadonlyFhirJson<R4.ContactPoint>;

/** Narrows a lookup to contact points of one use, such as `"mobile"`. */
export interface ContactPointOptions {
  readonly use?: ContactPointUse;
}

const selects =
  (system: ContactPointSystem, options: ContactPointOptions) =>
  (point: Point): boolean =>
    point.system === system &&
    (options.use === undefined || point.use === options.use);

/** The first contact point of `system`, ordered by `rank` when the points state one. */
export const bySystem = (
  points: readonly Point[] | undefined,
  system: ContactPointSystem,
  options: ContactPointOptions = {},
): Point | undefined => allBySystem(points, system, options)[0];

/** Every contact point of `system`, lowest `rank` first, unranked last in their order. */
export const allBySystem = (
  points: readonly Point[] | undefined,
  system: ContactPointSystem,
  options: ContactPointOptions = {},
): readonly Point[] =>
  (points ?? [])
    .filter(selects(system, options))
    .map((point, index) => ({ point, index }))
    .toSorted(
      (left, right) =>
        (left.point.rank ?? Number.POSITIVE_INFINITY) -
          (right.point.rank ?? Number.POSITIVE_INFINITY) ||
        left.index - right.index,
    )
    .map(({ point }) => point);
