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
import { cn } from "@/utils/className";

interface ToasterProps extends ToasterPropsBase {}

/**
 * Maps Sonner's color variables to theme tokens, so toasts follow the theme that applies to the toaster.
 * Sonner also sets a system font, which `inherit` replaces with the font of the page.
 */
const themeStyle = {
  "--normal-bg": "var(--color-popover)",
  "--normal-border": "var(--color-border)",
  "--normal-text": "var(--color-popover-foreground)",
  fontFamily: "inherit",
} as CSSProperties;

/**
 * Replaces the colors that Sonner hardcodes instead of reading from variables.
 * Sonner's styles are not in a cascade layer, so utilities need `!important` to override them.
 */
const themeClassNames = {
  description:
    "in-data-[styled=true]:text-inherit! in-data-[styled=true]:opacity-80",
  cancelButton:
    "in-data-[styled=true]:bg-secondary! in-data-[styled=true]:text-secondary-foreground!",
  closeButton:
    "in-data-[styled=true]:hover:bg-accent! in-data-[styled=true]:hover:border-border!",
};

/**
 * Toaster context provider.
 * Toasts use the colors of the active Grove theme and the font of the page.
 */
export const Toaster = ({ toastOptions, style, ...props }: ToasterProps) => {
  const t = useGroveTranslations();
  return (
    <ToasterBase
      data-slot="toaster"
      position="bottom-center"
      containerAriaLabel={t("toaster.label")}
      toastOptions={{
        closeButtonAriaLabel: t("toaster.close"),
        ...toastOptions,
        classNames: {
          ...toastOptions?.classNames,
          description: cn(
            themeClassNames.description,
            toastOptions?.classNames?.description,
          ),
          cancelButton: cn(
            themeClassNames.cancelButton,
            toastOptions?.classNames?.cancelButton,
          ),
          closeButton: cn(
            themeClassNames.closeButton,
            toastOptions?.classNames?.closeButton,
          ),
        },
      }}
      style={{ ...themeStyle, ...style }}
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
