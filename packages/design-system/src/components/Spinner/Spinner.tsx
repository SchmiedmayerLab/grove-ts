//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Loader2 } from "lucide-react";
import type { ComponentProps } from "react";
import { useGroveTranslations } from "@/messages/messages";
import { cn } from "@/utils/className";

export interface SpinnerProps extends ComponentProps<typeof Loader2> {}

/**
 * Loading indicator icon, shows infinite spinning animation.
 */
export const Spinner = ({ className, ...props }: SpinnerProps) => {
  const t = useGroveTranslations();
  return (
    <Loader2
      data-slot="spinner"
      className={cn("text-muted-foreground animate-spin", className)}
      aria-label={t("spinner.label")}
      aria-live="polite"
      role="status"
      {...props}
    />
  );
};
