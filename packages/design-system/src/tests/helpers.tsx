//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  render,
  type RenderOptions,
  type RenderResult,
} from "@testing-library/react";
import type { ReactNode } from "react";
import { GroveProvider, type GroveContextType } from "@/GroveProvider";
import type { ColorScheme } from "@/theme/utils";

interface TestProvidersProps {
  children: ReactNode;
  /**
   * Color scheme of the GroveProvider.
   * Leave it out for the provider's light default.
   */
  colorScheme?: ColorScheme;
  /**
   * Element that receives the theme instead of the document root.
   */
  root?: HTMLElement | null;
}

const queryClient = new QueryClient();

const groveProviderContext: GroveContextType = {
  router: {
    Link: (props) => <a {...props} />,
  },
};

/**
 * Renders all required context providers for test environments.
 */
export const TestProviders = ({
  children,
  colorScheme,
  root,
}: TestProvidersProps) => (
  <QueryClientProvider client={queryClient}>
    <GroveProvider
      {...groveProviderContext}
      colorScheme={colorScheme}
      root={root}
    >
      {children}
    </GroveProvider>
  </QueryClientProvider>
);

interface DefaultWrapperProps {
  children?: ReactNode;
}

const DefaultWrapper = ({ children }: DefaultWrapperProps) => <>{children}</>;

/**
 * Utility for tests that ensures component is rendered with every required context.
 */
export const renderWithProviders = (
  node: ReactNode,
  options?: RenderOptions,
): RenderResult =>
  render(node, {
    wrapper: ({ children }) => {
      const Wrapper = options?.wrapper ?? DefaultWrapper;
      return (
        <TestProviders>
          <Wrapper>{children}</Wrapper>
        </TestProviders>
      );
    },
  });
