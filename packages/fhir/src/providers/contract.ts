//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type * as R4 from "fhir/r4.js";
import type { ProviderCode } from "../exchange/record.js";

/** A UCUM unit and the values the measurement admits, bounds included. */
export interface QuantityContract {
  readonly unit: Required<Pick<R4.Quantity, "code" | "system" | "unit">>;
  readonly minimum?: number;
  readonly maximum?: number;
}

/** What the guide fixes for the Observations of one measurement. */
export interface Measurement {
  readonly profile: string;
  readonly codes: readonly R4.Coding[];
  readonly category?: R4.Coding;
  readonly effective: string;
  readonly quantity?: QuantityContract;
  /** The method, where the measurement fixes one. */
  readonly method?: R4.Coding;
  /** The code system of a coded result, and the codes the measurement admits. */
  readonly result?: {
    readonly system: string;
    readonly codes: readonly string[];
  };
  readonly components?: ReadonlyArray<{
    readonly id: "diastolic" | "systolic";
    readonly code: R4.Coding;
    readonly quantity: QuantityContract;
  }>;
}

/** Where a workout states its activity, and what the provider's types mean. */
export interface ActivityContract {
  readonly path: string;
  /** The code system of the provider's types, if the provider documents them. */
  readonly system?: string;
  /** The shared activity by the provider's type, or `null` for a type without an output. */
  readonly types: Readonly<Record<string, string | null>>;
}

/** One element of a source row, with its measurement or the reason it has no output. */
export interface SourceElement {
  readonly path: string;
  readonly measurement?: string;
  readonly omission?: "not-admitted" | "not-yet-implemented";
  /** The guide's code for the omission, where it is not that of the reason. */
  readonly diagnostic?: "mobile-input.intentionally-unsupported-source-type";
  /** The aggregation method the source uses, where the measurement leaves a choice. */
  readonly method?: R4.Coding;
  /** The output role, where it is not the measurement's identifier. */
  readonly role?: string;
  readonly activity?: ActivityContract;
}

export type ProviderSources = Readonly<
  Record<
    ProviderCode,
    {
      readonly profile: string;
      readonly tokens: Readonly<Record<string, readonly SourceElement[]>>;
    }
  >
>;
