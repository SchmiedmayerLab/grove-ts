//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";
import { type Identified, isAbsolute, isTo } from "./reference.custom.js";

type BundleJson = ReadonlyFhirJson<R4.Bundle>;

/** The entry resources of `resourceType`, in entry order. */
export const resources = <Type extends R4.FhirResource["resourceType"]>(
  bundle: BundleJson,
  resourceType: Type,
): ReadonlyArray<
  ReadonlyFhirJson<Extract<R4.FhirResource, { resourceType: Type }>>
> =>
  (bundle.entry ?? []).flatMap((entry) => {
    const resource = entry.resource;
    return resource?.resourceType === resourceType
      ? [
          resource as unknown as ReadonlyFhirJson<
            Extract<R4.FhirResource, { resourceType: Type }>
          >,
        ]
      : [];
  });

/**
 * The entry resource a reference names. An absolute reference, including `urn:uuid:`, names
 * the entry whose `fullUrl` equals it without a trailing `/_history/<version>`; a relative
 * `Type/id` reference names the entry resource with that type and id.
 */
export const resolve = (
  bundle: BundleJson,
  reference: ReadonlyFhirJson<R4.Reference> | undefined,
): Identified | undefined => {
  const literal = reference?.reference;
  if (literal === undefined || reference === undefined) return undefined;
  const entries = bundle.entry ?? [];
  if (isAbsolute(literal)) {
    // A versioned reference names a version of the resource whose fullUrl it extends.
    const unversioned = literal.replace(/\/_history\/[^/]+$/u, "");
    return entries.find((entry) => entry.fullUrl === unversioned)?.resource;
  }
  const match = entries.find(
    (entry) =>
      entry.resource !== undefined &&
      isTo(reference, entry.resource as Identified),
  );
  return match?.resource;
};
