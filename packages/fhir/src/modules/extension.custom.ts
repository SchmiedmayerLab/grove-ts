//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

type ExtensionJson = ReadonlyFhirJson<R4.Extension>;

/** Anything that carries extensions: every element and resource. */
export interface ExtensionOwner {
  readonly extension?: readonly ExtensionJson[] | undefined;
}

/** The first extension with `url`. */
export const byUrl = (
  owner: ExtensionOwner | undefined,
  url: string,
): ExtensionJson | undefined =>
  owner?.extension?.find((extension) => extension.url === url);

/** Every extension with `url`. */
export const allByUrl = (
  owner: ExtensionOwner | undefined,
  url: string,
): readonly ExtensionJson[] =>
  (owner?.extension ?? []).filter((extension) => extension.url === url);
