//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import { ConversionError, requireText } from "./error.js";

/** A complete business identifier: `Identifier.system` and `Identifier.value`. */
export interface BusinessIdentifier {
  /** An absolute ASCII URI. */
  readonly system: string;
  readonly value: string;
}

/** The deployment's key for the opaque identities of its records. */
export interface IdentityOptions {
  /** The absolute URI the deployment's identifier systems are formed under. */
  readonly root: string;
  /** Names exactly one key for the lifetime of the deployment. It is visible in every identifier. */
  readonly keyId: string;
  /** The positive epoch of the key. */
  readonly epoch: number;
  /** The secret HMAC key, at least 32 bytes. */
  readonly key: Uint8Array;
}

/** The identity kinds minted here, with the role each states in `Identifier.type`. */
const ROLES = {
  "provider-record": "source-record",
  "provider-output": "source-output",
  "provider-artifact": "source-artifact",
  "device-snapshot": "device-snapshot",
  "record-version": "record-version",
} as const;

export type IdentityKind = keyof typeof ROLES;

/** Mints the typed opaque identifier of a kind from its components, in protocol order. */
export type Mint = (
  kind: IdentityKind,
  components: readonly string[],
) => Promise<Required<Pick<R4.Identifier, "system" | "type" | "value">>>;

export const MOBILE = "https://grovealliance.org/fhir/mobile";
const FULL_URL_NAMESPACE = "43df4575bff75a579a802472cd2b0623";
const ABSOLUTE_URI =
  /^[A-Za-z][\dA-Za-z+.-]*:(?:[\w!#$&'()*+,./:;=?@[\]~-]|%[\dA-Fa-f]{2})+$/u;

const encoder = new TextEncoder();

/** The unsigned 32-bit big-endian length and UTF-8 bytes of each field, after `prefix`. */
const frame = (
  fields: readonly string[],
  prefix: readonly number[] = [],
): Uint8Array<ArrayBuffer> => {
  const parts = fields.map((field) => encoder.encode(field));
  const framed = new Uint8Array(
    parts.reduce((length, part) => length + 4 + part.length, prefix.length),
  );
  framed.set(prefix);
  const view = new DataView(framed.buffer);
  let offset = prefix.length;
  for (const part of parts) {
    view.setUint32(offset, part.length);
    framed.set(part, offset + 4);
    offset += 4 + part.length;
  }
  return framed;
};

const base64Url = (bytes: ArrayBuffer): string =>
  btoa(String.fromCodePoint(...new Uint8Array(bytes)))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");

/**
 * `grove-canonical-json-v0` of a JSON value: sorted members, no whitespace.
 *
 * Numbers are written as `JSON.stringify` writes them, so the digest covers what a caller sends.
 */
export const canonicalJson = (value: unknown): string => {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  if (typeof value !== "object" || value === null) return JSON.stringify(value);
  const members = Object.entries(value)
    .filter(([, member]) => member !== undefined)
    .toSorted(([left], [right]) => (left < right ? -1 : 1))
    .map(
      ([name, member]) => `${JSON.stringify(name)}:${canonicalJson(member)}`,
    );
  return `{${members.join(",")}}`;
};

/** The digest of a node's canonical content. */
export const contentDigest = async (node: object): Promise<string> =>
  base64Url(
    await crypto.subtle.digest("SHA-256", encoder.encode(canonicalJson(node))),
  );

/** The digest of a conversion Provenance and the outputs it targets, in target order. */
export const recordContentDigest = async (
  provenance: object,
  outputs: readonly object[],
): Promise<string> =>
  base64Url(
    await crypto.subtle.digest(
      "SHA-256",
      frame([
        "org.grovealliance.fhir.record-content.v0",
        ...[provenance, ...outputs].map(canonicalJson),
      ]),
    ),
  );

/** The deterministic UUID version 5 URN of an identifier. */
export const fullUrl = async (
  identifier: BusinessIdentifier,
): Promise<string> => {
  const namespace = (FULL_URL_NAMESPACE.match(/../gu) ?? []).map((byte) =>
    Number.parseInt(byte, 16),
  );
  const hash = await crypto.subtle.digest(
    "SHA-1",
    frame([identifier.system, identifier.value], namespace),
  );
  const bytes = new Uint8Array(hash, 0, 16);
  bytes[6] = ((bytes[6] ?? 0) & 0x0f) | 0x50;
  bytes[8] = ((bytes[8] ?? 0) & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
  return `urn:uuid:${hex.replace(/^(.{8})(.{4})(.{4})(.{4})/u, "$1-$2-$3-$4-")}`;
};

/** An exchange Bundle entry under its key. */
export const keyedEntry = async (
  key: Awaited<ReturnType<Mint>>,
  resource: R4.FhirResource,
): Promise<R4.BundleEntry & { fullUrl: string }> => ({
  extension: [
    {
      url: `${MOBILE}/StructureDefinition/grove-exchange-entry-key`,
      valueIdentifier: key,
    },
  ],
  fullUrl: await fullUrl(key),
  resource,
});

export const requireUri = (path: string, value: string): string => {
  if (!ABSOLUTE_URI.test(value) || !URL.canParse(value)) {
    throw new ConversionError(
      "invalid-configuration",
      path,
      "must be an absolute ASCII URI.",
    );
  }
  return value;
};

/** A complete business identifier outside the systems Grove identities use. */
export const requireIdentifier = (
  path: string,
  { system, value }: BusinessIdentifier,
): BusinessIdentifier => {
  requireUri(`${path}.system`, system);
  if (
    system.startsWith(`${MOBILE}/CodeSystem/`) ||
    /\/NamingSystem\/grove-[\da-z-]+-v0\//u.test(system)
  ) {
    throw new ConversionError(
      "invalid-configuration",
      `${path}.system`,
      "must not be a system reserved for Grove identities.",
    );
  }
  requireText("invalid-configuration", `${path}.value`, value);
  return { system, value };
};

/** Mints identifiers under any key; `createMint` is the entry point that refuses the test key. */
export const mintWith = async (options: IdentityOptions): Promise<Mint> => {
  const { epoch } = options;
  const keyId = requireText(
    "invalid-configuration",
    "identity.keyId",
    options.keyId,
  );
  const root = requireUri("identity.root", options.root).replace(/\/$/u, "");
  if (!/^[\w.-]+$/u.test(keyId)) {
    throw new ConversionError(
      "invalid-configuration",
      "identity.keyId",
      "must consist of ASCII letters, digits, '.', '_' and '-'.",
    );
  }
  if (!Number.isSafeInteger(epoch) || epoch < 1) {
    throw new ConversionError(
      "invalid-configuration",
      "identity.epoch",
      "must be a positive integer.",
    );
  }
  if (!(options.key instanceof Uint8Array) || options.key.length < 32) {
    throw new ConversionError(
      "invalid-configuration",
      "identity.key",
      "must be a Uint8Array of at least 32 bytes.",
    );
  }
  const key = await crypto.subtle.importKey(
    "raw",
    new Uint8Array(options.key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return async (kind, components) => {
    for (const component of components) {
      requireText("invalid-payload", kind, component);
    }
    const digest = await crypto.subtle.sign(
      "HMAC",
      key,
      frame(["org.grovealliance.fhir.identity.v0", kind, ...components]),
    );
    return {
      system: `${root}/NamingSystem/grove-${kind}-v0/${keyId}/${epoch}`,
      type: {
        coding: [
          {
            code: ROLES[kind],
            system: `${MOBILE}/CodeSystem/grove-identifier-role`,
          },
        ],
      },
      value: `v0:${keyId}:${epoch}:${base64Url(digest)}`,
    };
  };
};

export const createMint = async (options: IdentityOptions): Promise<Mint> => {
  const mint = await mintWith(options);
  // The conformance key the guide publishes: the bytes 0 to 31.
  if (
    options.key.length === 32 &&
    options.key.every((byte, index) => byte === index)
  ) {
    throw new ConversionError(
      "invalid-configuration",
      "identity.key",
      "must not be the published conformance key.",
    );
  }
  return mint;
};
