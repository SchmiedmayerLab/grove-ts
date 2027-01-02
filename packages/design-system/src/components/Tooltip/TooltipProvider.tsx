//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Tooltip as TooltipPrimitive } from "radix-ui";
import { type ComponentProps, createContext, type ReactNode, use } from "react";

// GroveProvider imports this file, so it must not import GroveProvider.

const HasTooltipProviderContext = createContext(false);

/**
 * Shares the open delay between the tooltips inside it.
 * Once a tooltip has opened, moving to a neighbouring tooltip within `skipDelayDuration` opens it without its delay.
 * `GroveProvider` already contains one, so use it only to change the settings for a part of the application.
 * Built on top of [radix-ui Tooltip Provider](https://www.radix-ui.com/primitives/docs/components/tooltip#provider).
 */
export const TooltipProvider = (
  props: ComponentProps<typeof TooltipPrimitive.Provider>,
) => (
  <HasTooltipProviderContext value={true}>
    <TooltipPrimitive.Provider {...props} />
  </HasTooltipProviderContext>
);

interface DefaultTooltipProviderProps {
  children?: ReactNode;
}

/**
 * Creates a TooltipProvider only when there is none above.
 */
export const DefaultTooltipProvider = ({
  children,
}: DefaultTooltipProviderProps) =>
  use(HasTooltipProviderContext) ? (
    children
  ) : (
    <TooltipProvider>{children}</TooltipProvider>
  );
