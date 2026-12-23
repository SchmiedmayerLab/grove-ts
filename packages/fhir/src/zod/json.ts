//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Extension } from "fhir/r4.js";

type JsonPrimitive = boolean | number | string;

type Nullish<Value> =
  | (undefined extends Value ? undefined : never)
  | (null extends Value ? null : never);

type FhirJsonProperty<Key extends PropertyKey, Value> = [
  NonNullable<Value>,
] extends [ReadonlyArray<infer Element>]
  ? | (Key extends `_${string}`
        ? Array<FhirJson<Element> | null>
        : [Element] extends [JsonPrimitive]
          ? Array<Element | null>
          : Array<FhirJson<Element>>)
    | Nullish<Value>
  : FhirJson<Value>;

type PrimitiveShadowedKey<Value extends object> = {
  [Key in keyof Value]-?: Key extends string
    ? `_${Key}` extends keyof Value
      ? Key
      : never
    : never;
}[keyof Value];

type FhirJsonMapped<Value extends object> = {
  [Key in keyof Value]: FhirJsonProperty<Key, Value[Key]>;
};

type FhirJsonElement<Value extends object> = Omit<
  FhirJsonMapped<Value>,
  PrimitiveShadowedKey<Value>
> &
  // A required FHIR primitive element can exist through `_field` metadata alone, so the JSON
  // value property is not independently required even when a declaration package models it so.
  Partial<Pick<FhirJsonMapped<Value>, PrimitiveShadowedKey<Value>>>;

/**
 * Extension.url is an XML attribute, so FHIR JSON gives it no `_url` element, although
 * `@types/fhir` declares one. Without it, `url` stays required. The exception applies to
 * Extension alone, recognized by its exact set of keys: types that merely share its shape, such
 * as BundleLink or TestScriptMetadataLink, have other keys and keep their `_url` element.
 */
type FhirJsonObject<Value extends object> = [keyof Value] extends [
  keyof Extension,
]
  ? [keyof Extension] extends [keyof Value]
    ? FhirJsonElement<Omit<Value, "_url">>
    : FhirJsonElement<Value>
  : FhirJsonElement<Value>;

/**
 * Corrects declaration packages that omit legal null placeholders from repeating FHIR JSON
 * primitive value and `_shadow` arrays, and permits a primitive value to be omitted when its
 * `_shadow` Element carries the element, while preserving every other published property shape.
 */
export type FhirJson<Value> = Value extends JsonPrimitive | null | undefined
  ? Value
  : Value extends object
    ? FhirJsonObject<Value>
    : Value;

type ReadonlyDeep<Value> = Value extends JsonPrimitive | null | undefined
  ? Value
  : Value extends ReadonlyArray<infer Element>
    ? ReadonlyArray<ReadonlyDeep<Element>>
    : Value extends object
      ? { readonly [Key in keyof Value]: ReadonlyDeep<Value[Key]> }
      : Value;

/**
 * `FhirJson<Value>` with every property and array readonly at every level: the input of the
 * helper functions, which accepts parsed schema output, a plain `@types/fhir` value and frozen
 * data alike.
 */
export type ReadonlyFhirJson<Value> = ReadonlyDeep<FhirJson<Value>>;
