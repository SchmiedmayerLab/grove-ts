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
  readonly integer?: true;
}

/** What the guide fixes for the Observations of one measurement. */
export interface Measurement {
  readonly profile: string;
  readonly codes: readonly R4.Coding[];
  readonly category?: R4.Coding;
  readonly effective: string;
  readonly quantity?: QuantityContract;
  /** The aggregation method, where the measurement fixes one. */
  readonly method?: Pick<R4.Coding, "code" | "display">;
  readonly components?: ReadonlyArray<{
    readonly id: "diastolic" | "systolic";
    readonly code: R4.Coding;
    readonly quantity: QuantityContract;
  }>;
}

/** One element of a source row, with its measurement or the reason it has no output. */
export interface SourceElement {
  readonly path: string;
  readonly measurement?: string;
  readonly omission?: "not-admitted" | "not-yet-implemented";
  /** The aggregation method the source uses, where the measurement leaves a choice. */
  readonly method?: string;
  /** The output role, where it is not the measurement's identifier. */
  readonly role?: string;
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
