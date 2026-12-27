//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { ClipboardCopy } from "lucide-react";
import type { ReactNode } from "react";
import { useGroveTranslations } from "@/messages/messages";
import { cn } from "@/utils/className";
import { copyToClipboard } from "../../utils/misc";

// children prop is string = value is optional, because string is copyable
interface StringChildrenProps {
  children: string;
  value?: string;
}

// children prop is ReactNode = value is required, because ReactNode might not be a copyable string
interface ReactNodeChildrenProps {
  children: ReactNode;
  value: string;
}

type CopyTextProps = (StringChildrenProps | ReactNodeChildrenProps) & {
  className?: string;
};

/**
 * Displays copiable text.
 * Useful for displaying truncated ids in a compact manner,
 * ensuring more screen estate.
 *
 * @example
 * ```tsx
 * // With default value
 * <CopyText>50e8400-e29b-41d4-a716-446655440000</CopyText>
 * ```
 *
 * @example
 * ```tsx
 * // With custom value
 * <CopyText value="50e8400-e29b-41d4-a716-446655440000">Copy user UUID</CopyText>
 * ```
 */
export const CopyText = ({ children, className, value }: CopyTextProps) => {
  const t = useGroveTranslations();
  let copyValue = value;
  if (copyValue === undefined) {
    if (typeof children !== "string")
      throw new TypeError(
        "CopyText requires a string child or an explicit value",
      );
    copyValue = children;
  }
  return (
    <button
      data-slot="copy-text"
      type="button"
      className={cn(
        "interactive-opacity flex w-full items-center gap-2 rounded-sm",
        className,
      )}
      onClick={async () => {
        await copyToClipboard(copyValue, {
          successMessage: t("copyText.copied"),
        });
      }}
      aria-label={t("copyText.label", { value: copyValue })}
    >
      <span className="truncate">{children}</span>
      <span className="flex">
        <ClipboardCopy className="text-muted-foreground size-5" />
      </span>
    </button>
  );
};
