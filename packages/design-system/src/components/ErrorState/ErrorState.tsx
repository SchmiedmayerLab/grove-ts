//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { Badge, type BadgeProps } from "@/components/Badge";
import { nodeArgument, useGroveTranslations } from "@/messages/messages";

export interface ErrorStateProps extends BadgeProps {
  /**
   * Name of the presented missing data entity.
   * Provide pluralized and lowercased.
   * @example "users"
   */
  entityName?: ReactNode;
}

/**
 * Component for surfacing operational errors.
 * Most often used for data queries and form mutation errors.
 */
export const ErrorState = ({
  children,
  entityName,
  ...props
}: ErrorStateProps) => {
  const t = useGroveTranslations();
  return (
    <Badge
      data-slot="error-state"
      size="lg"
      variant="subtle"
      intent="danger"
      role="alert"
      {...props}
    >
      <CircleAlert />
      <span>
        {children ??
          t.rich("errorState.message", {
            entityName: nodeArgument(entityName),
          })}
      </span>
    </Badge>
  );
};
