//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta } from "@storybook/react";
import { action } from "storybook/actions";
import { Radio, RadioRoot } from "./Radio";

const meta: Meta = {
  title: "Components/Radio",
};

export default meta;

/**
 * Radio just renders standalone radio input. For complete radio, see RadioGroup.
 */
export const Default = () => (
  <RadioRoot onValueChange={action("onValueChange")}>
    <Radio value="standalone" />
  </RadioRoot>
);

/**
 * With `aria-invalid` on the group, which `Field` sets after a failed validation, every radio has a danger border and focus ring.
 */
export const Invalid = () => (
  <RadioRoot aria-invalid onValueChange={action("onValueChange")}>
    <Radio value="first" />
    <Radio value="second" />
  </RadioRoot>
);
