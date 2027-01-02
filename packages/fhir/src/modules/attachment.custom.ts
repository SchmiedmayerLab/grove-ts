//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

const BASE64 = /^[A-Za-z0-9+/]*={0,2}$/u;

/** The bytes of the attachment's inline `data`, or `undefined` without valid base64 data. */
export const data = (
  attachment: ReadonlyFhirJson<R4.Attachment> | undefined,
): Uint8Array | undefined => {
  const encoded = attachment?.data?.replaceAll(/\s/gu, "");
  if (
    encoded === undefined ||
    encoded.length % 4 !== 0 ||
    !BASE64.test(encoded)
  ) {
    return undefined;
  }
  return Uint8Array.from(atob(encoded), (character) => character.charCodeAt(0));
};

/** An attachment that carries `bytes` inline, with their size. */
export const withData = (
  bytes: Uint8Array,
  contentType: string,
): ReadonlyFhirJson<R4.Attachment> => {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return { contentType, data: btoa(binary), size: bytes.length };
};
