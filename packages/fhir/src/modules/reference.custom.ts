//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

type ReferenceJson = ReadonlyFhirJson<R4.Reference>;

/** A resource as far as references need it. */
export interface Identified {
  readonly resourceType: string;
  readonly id?: string | undefined;
}

const LITERAL =
  /^(?:.*\/)?([A-Z][A-Za-z]+)\/([A-Za-z0-9\-.]{1,64})(?:\/_history\/[^/]+)?$/u;

/** A reference to `resource`, or `undefined` when it has no id. */
export const to = (
  resource: Identified,
  display?: string,
): ReadonlyFhirJson<R4.Reference> | undefined => {
  if (resource.id === undefined) return undefined;
  return {
    reference: `${resource.resourceType}/${resource.id}`,
    ...(display === undefined ? {} : { display }),
  };
};

/** The resource type a reference names, from `type` or from its literal reference. */
export const type = (
  reference: ReferenceJson | undefined,
): string | undefined => {
  if (reference === undefined) return undefined;
  if (reference.type !== undefined) return reference.type;
  return reference.reference === undefined
    ? undefined
    : LITERAL.exec(reference.reference)?.[1];
};

/** A literal reference that names its target by an absolute URL or URN, not by `Type/id`. */
export const isAbsolute = (literal: string): boolean =>
  /^[A-Za-z][A-Za-z0-9+.-]*:/u.test(literal);

/** Whether a relative or absolute literal reference points at `resource`. */
export const isTo = (
  reference: ReferenceJson | undefined,
  resource: Identified,
): boolean => {
  if (reference?.reference === undefined || resource.id === undefined)
    return false;
  const match = LITERAL.exec(reference.reference);
  return match?.[1] === resource.resourceType && match[2] === resource.id;
};

/** The resource in `resource.contained` that a local reference (`#id`) names. */
export const contained = (
  resource: { readonly contained?: readonly Identified[] | undefined },
  reference: ReferenceJson | undefined,
): Identified | undefined => {
  const literal = reference?.reference;
  if (literal?.startsWith("#") !== true || literal.length === 1)
    return undefined;
  const id = literal.slice(1);
  return resource.contained?.find((candidate) => candidate.id === id);
};

/** The resources in `resource.contained` of `resourceType`, in order. */
export const containedByType = (
  resource: { readonly contained?: readonly Identified[] | undefined },
  resourceType: string,
): readonly Identified[] =>
  (resource.contained ?? []).filter(
    (candidate) => candidate.resourceType === resourceType,
  );
