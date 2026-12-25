//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { CSSProperties, ReactNode } from "react";
import {
  type ExternalToast,
  Toaster as ToasterBase,
  type ToasterProps as ToasterPropsBase,
  toast as sonnerToast,
} from "sonner";
import { useGroveTranslations } from "@/messages/messages";

interface ToasterProps extends ToasterPropsBase {}

/**
 * Sonner's color variables mapped to the Grove theme tokens,
 * so toasts follow the light or dark theme of the nearest `GroveProvider`.
 */
const themeStyle = {
  "--normal-bg": "var(--color-popover)",
  "--normal-bg-hover": "var(--color-accent)",
  "--normal-text": "var(--color-popover-foreground)",
  "--normal-border": "var(--color-border)",
  "--normal-border-hover": "var(--color-input)",
  "--gray2": "var(--color-accent)",
  "--gray5": "var(--color-input)",
  fontFamily: "inherit",
} as CSSProperties;

/**
 * Toaster context provider.
 * Toasts use the Grove theme tokens and the font of the surrounding page.
 */
export const Toaster = ({ style, toastOptions, ...props }: ToasterProps) => {
  const t = useGroveTranslations();
  return (
    <ToasterBase
      data-slot="toaster"
      position="bottom-center"
      containerAriaLabel={t("toaster.label")}
      style={{ ...themeStyle, ...style }}
      toastOptions={{
        closeButtonAriaLabel: t("toaster.close"),
        ...toastOptions,
        classNames: {
          description: "text-popover-foreground/80!",
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  );
};

type ToastTitle = (() => ReactNode) | ReactNode;

/**
 * A thin wrapper around the Sonner `toast` function that preserves the original API
 * while customizing the default behavior for error toasts.
 *
 * @example
 * ```ts
 * toast('Saved successfully');
 * toast({ title: 'Saved', description: 'Your changes were saved.' });
 * toast.error('Failed to save'); // displays for 5000ms by default
 * toast.error('Failed to save', { duration: 3000 }); // overrides default duration
 * ```
 */
export const toast: typeof sonnerToast = Object.assign(
  (message: ToastTitle, data?: ExternalToast) => sonnerToast(message, data), // Base callable function
  sonnerToast,
  {
    error: (message: ToastTitle, options?: ExternalToast) =>
      sonnerToast.error(message, {
        duration: 5000,
        ...options,
      }),
  },
);
