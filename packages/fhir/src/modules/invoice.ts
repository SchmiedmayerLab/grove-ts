//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//
// GENERATED FILE. Run `pnpm run generate:modules` after changing the generator or a custom module.
//

import type * as R4 from "fhir/r4.js";
import { type ChoiceAlternative, choiceValue } from "../support/choice.js";
import type { ReadonlyFhirJson } from "../zod/json.js";

/** An Invoice, as the functions of this module take it. */
export type Invoice = ReadonlyFhirJson<R4.Invoice>;

/** The value of `Invoice.lineItem.chargeItem[x]`, one of its alternatives. */
export type LineItemChargeItem =
  | {
      readonly type: "Reference";
      readonly value: ReadonlyFhirJson<R4.Reference>;
    }
  | {
      readonly type: "CodeableConcept";
      readonly value: ReadonlyFhirJson<R4.CodeableConcept>;
    };

const lineItemChargeItemAlternatives: readonly ChoiceAlternative[] = [
  ["Reference", "chargeItemReference", false],
  ["CodeableConcept", "chargeItemCodeableConcept", false],
];

/** Reference to ChargeItem containing details of this line item or an inline billing code */
export const lineItemChargeItem = (
  invoiceLineItem: ReadonlyFhirJson<R4.InvoiceLineItem>,
): LineItemChargeItem | undefined =>
  choiceValue(invoiceLineItem, lineItemChargeItemAlternatives) as
    | LineItemChargeItem
    | undefined;
