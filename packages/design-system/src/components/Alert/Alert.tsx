//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { intents } from "@/theme/intents";
import { cn } from "@/utils/className";
import type { AsChildProp } from "@/utils/misc";

const intentColors = "border-intent-border bg-intent-subtle text-intent-text";

export const alertVariants = {
  /**
   * Controls the meaning of the alert, and with it the color.
   * - `neutral`: notes without a status, on the surface of a card.
   * - `info`: information worth noticing.
   * - `success`: confirming that something worked.
   * - `warning`: potential problems that need attention.
   * - `danger`: errors and failed actions.
   *
   * @default "neutral"
   */
  intent: {
    neutral:
      "bg-raised text-foreground *:data-[slot=alert-description]:text-foreground-muted",
    info: [intents.info, intentColors],
    success: [intents.success, intentColors],
    warning: [intents.warning, intentColors],
    danger: [intents.danger, intentColors],
  },
};

export const alertVariance = cva(
  "grid grid-cols-[auto_minmax(0,1fr)_auto] items-start rounded-md border px-4 py-3 text-left text-sm wrap-anywhere *:[svg]:col-start-1 *:[svg]:mr-3 *:[svg]:size-4 *:[svg]:translate-y-0.5",
  {
    variants: alertVariants,
    defaultVariants: {
      intent: "neutral",
    },
  },
);

export interface AlertProps
  extends ComponentProps<"div">, VariantProps<typeof alertVariance> {
  /**
   * ARIA role of the alert.
   * - `status`: screen readers announce the content when it appears, without interrupting.
   * - `alert`: screen readers announce the content immediately.
   *   Use for problems that need attention now.
   * - `note`: the content is not announced.
   *   Use for text that is part of the page from the start.
   *
   * @default "alert" for the `danger` intent, "status" otherwise
   */
  role?: ComponentProps<"div">["role"];
}

/**
 * A callout that brings attention to a short message, without interrupting the task.
 *
 * Compose it from an optional icon, {@link AlertTitle}, {@link AlertDescription} and {@link AlertAction}.
 * The icon is any `svg` passed as a direct child.
 * It is decorative, so the title and the description must carry the meaning.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <Alert>
 *   <AlertTitle>Enrollment closes on Friday</AlertTitle>
 *   <AlertDescription>
 *     Participants can still join the study until then.
 *   </AlertDescription>
 * </Alert>
 * ```
 *
 * @example
 * ```tsx
 * // With icon and status color
 * <Alert intent="success">
 *   <CircleCheck />
 *   <AlertTitle>Invitation sent</AlertTitle>
 * </Alert>
 * ```
 *
 * @example
 * ```tsx
 * // Error with a way to recover
 * <Alert intent="danger">
 *   <CircleAlert />
 *   <AlertDescription>Saving the questionnaire failed.</AlertDescription>
 *   <AlertAction>
 *     <Button size="xs" variant="outline" onClick={retry}>
 *       Retry
 *     </Button>
 *   </AlertAction>
 * </Alert>
 * ```
 */
export const Alert = ({
  className,
  intent = "neutral",
  role = intent === "danger" ? "alert" : "status",
  ...props
}: AlertProps) => (
  <div
    data-slot="alert"
    data-intent={intent}
    role={role}
    className={cn(alertVariance({ intent }), className)}
    {...props}
  />
);

export interface AlertTitleProps extends ComponentProps<"div"> {
  asChild?: AsChildProp;
}

/**
 * Title of the {@link Alert}.
 * Says what happened in a few words.
 *
 * Renders a `div`, because the right heading level depends on the page.
 * Use `asChild` to render a heading when the alert is a section of the page.
 *
 * @example
 * ```tsx
 * <AlertTitle>Invitation sent</AlertTitle>
 * ```
 *
 * @example
 * ```tsx
 * // As a heading
 * <AlertTitle asChild>
 *   <h2>Before you start</h2>
 * </AlertTitle>
 * ```
 */
export const AlertTitle = ({
  className,
  asChild,
  ...props
}: AlertTitleProps) => {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="alert-title"
      className={cn("peer/alert-title col-start-2 font-medium", className)}
      {...props}
    />
  );
};

export interface AlertDescriptionProps extends ComponentProps<"div"> {
  asChild?: AsChildProp;
}

/**
 * Description of the {@link Alert}.
 * Explains the message of the alert, alone or below an {@link AlertTitle}.
 * Links inside are underlined.
 *
 * Renders a `div`, so it can hold paragraphs and lists.
 * Use `asChild` to render a different element.
 *
 * @example
 * ```tsx
 * <AlertDescription>
 *   Participants can still join the study until Friday.
 * </AlertDescription>
 * ```
 */
export const AlertDescription = ({
  className,
  asChild,
  ...props
}: AlertDescriptionProps) => {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="alert-description"
      className={cn(
        "col-start-2 peer-data-[slot=alert-title]/alert-title:mt-0.5 **:[a]:font-medium **:[a]:underline **:[a]:underline-offset-4",
        className,
      )}
      {...props}
    />
  );
};

/**
 * Slot for the controls of the {@link Alert}, like a retry or dismiss button.
 * Displayed at the end of the alert, vertically centered.
 * Use `sm` buttons next to a title with a description, and `xs` buttons next to a single line of text.
 *
 * @example
 * ```tsx
 * <AlertAction>
 *   <Button size="sm" variant="outline">Retry</Button>
 * </AlertAction>
 * ```
 */
export const AlertAction = ({ className, ...props }: ComponentProps<"div">) => (
  <div
    data-slot="alert-action"
    className={cn(
      "col-start-3 row-span-2 row-start-1 -my-0.5 ml-4 flex items-center gap-2 self-center",
      className,
    )}
    {...props}
  />
);
