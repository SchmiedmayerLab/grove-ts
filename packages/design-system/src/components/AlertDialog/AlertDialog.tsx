//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import type { ComponentProps } from "react";
import { usePortalContainer } from "@/GroveProvider";
import { useGroveTranslations } from "@/messages/messages";
import { cn } from "@/utils/className";
import { type Size, sizeToMaxWidthRecord } from "@/utils/tailwind";
import { Button, type ButtonProps } from "../Button";
import { DialogFooter, DialogHeader } from "../Dialog";
import { dialogClasses } from "../Dialog/dialogClasses";

/**
 * Main wrapper for AlertDialog functionality.
 *
 * An alert dialog interrupts the user with a question that needs an answer before the task can continue,
 * like confirming an action that cannot be undone.
 * Unlike {@link Dialog}, it has the `alertdialog` role, opens with focus on {@link AlertDialogCancel}
 * and does not close when the user clicks outside of it.
 * Escape closes it, which counts as canceling.
 *
 * Use {@link Dialog} for content the user can dismiss freely, like forms and details.
 * To confirm a deletion, use `ConfirmDeleteDialog`, which is built on it and brings its own texts.
 *
 * Built on top of [radix-ui Alert Dialog](https://www.radix-ui.com/primitives/docs/components/alert-dialog)
 *
 * @example
 * ```tsx
 * // Basic usage with AlertDialogTrigger
 * <AlertDialog>
 *   <AlertDialogTrigger asChild>
 *     <Button variant="outline">Archive study</Button>
 *   </AlertDialogTrigger>
 *   <AlertDialogContent>
 *     <AlertDialogHeader>
 *       <AlertDialogTitle>Archive this study?</AlertDialogTitle>
 *       <AlertDialogDescription>
 *         Participants can no longer submit data.
 *       </AlertDialogDescription>
 *     </AlertDialogHeader>
 *     <AlertDialogFooter>
 *       <AlertDialogCancel />
 *       <AlertDialogAction onClick={archive}>Archive</AlertDialogAction>
 *     </AlertDialogFooter>
 *   </AlertDialogContent>
 * </AlertDialog>
 * ```
 *
 * @example
 * ```tsx
 * // Controlled, with an action that keeps the dialog open until it finishes
 * <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
 *   <AlertDialogContent>
 *     <AlertDialogHeader>
 *       <AlertDialogTitle>Delete this field?</AlertDialogTitle>
 *       <AlertDialogDescription>
 *         Collected responses are not changed.
 *       </AlertDialogDescription>
 *     </AlertDialogHeader>
 *     <AlertDialogFooter>
 *       <AlertDialogCancel />
 *       <AlertDialogAction
 *         intent="danger"
 *         isPending={isPending}
 *         disabled={isPending}
 *         onClick={(event) => {
 *           event.preventDefault();
 *           void deleteField().then(() => setIsOpen(false));
 *         }}
 *       >
 *         Delete
 *       </AlertDialogAction>
 *     </AlertDialogFooter>
 *   </AlertDialogContent>
 * </AlertDialog>
 * ```
 */
export const AlertDialog = AlertDialogPrimitive.Root;

export const AlertDialogTrigger = AlertDialogPrimitive.Trigger;

/**
 * Renders alert dialog content in a portal, inside the `root` of the nearest `GroveProvider` or `document.body`.
 */
export const AlertDialogPortal = ({
  container,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Portal>) => (
  <AlertDialogPrimitive.Portal
    container={usePortalContainer(container)}
    {...props}
  />
);

/**
 * Displays overlay behind the alert dialog content.
 * Clicking it does not close the alert dialog.
 */
export const AlertDialogOverlay = ({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Overlay>) => (
  <AlertDialogPrimitive.Overlay
    data-slot="alert-dialog-overlay"
    className={cn(dialogClasses.overlay, className)}
    {...props}
  />
);

interface AlertDialogContentElementProps extends ComponentProps<
  typeof AlertDialogPrimitive.Content
> {
  /**
   * Determines maximum width of the alert dialog.
   * @default "lg"
   */
  size?: Size | null;
}

/**
 * Ready to use alert dialog content, without portal and overlay.
 * Provides the default styling and size constraints.
 * Use it with {@link AlertDialogPortal} and {@link AlertDialogOverlay} when {@link AlertDialogContent} does not fit.
 */
export const AlertDialogContentElement = ({
  size = "lg",
  className,
  ...props
}: AlertDialogContentElementProps) => (
  <AlertDialogPrimitive.Content
    data-slot="alert-dialog-content"
    className={cn(
      dialogClasses.content,
      size && sizeToMaxWidthRecord[size],
      className,
    )}
    {...props}
  />
);

interface AlertDialogContentProps extends AlertDialogContentElementProps {}

/**
 * The main content container for the AlertDialog.
 *
 * Handles portal, overlay, size constraints, centered positioning and animations.
 * It has no close button: the user answers with {@link AlertDialogCancel} or {@link AlertDialogAction}.
 * Always render {@link AlertDialogCancel}, so that there is a visible way out.
 *
 * @example
 * ```tsx
 * <AlertDialogContent size="sm">
 *   <AlertDialogHeader>
 *     <AlertDialogTitle>Leave this page?</AlertDialogTitle>
 *     <AlertDialogDescription>Unsaved changes will be lost.</AlertDialogDescription>
 *   </AlertDialogHeader>
 *   <AlertDialogFooter>
 *     <AlertDialogCancel>Stay</AlertDialogCancel>
 *     <AlertDialogAction>Leave</AlertDialogAction>
 *   </AlertDialogFooter>
 * </AlertDialogContent>
 * ```
 */
export const AlertDialogContent = (props: AlertDialogContentProps) => (
  <AlertDialogPortal>
    <AlertDialogOverlay />
    <AlertDialogContentElement {...props} />
  </AlertDialogPortal>
);

/**
 * Container for alert dialog header elements.
 *
 * Contains {@link AlertDialogTitle} and {@link AlertDialogDescription}.
 */
export const AlertDialogHeader = (
  props: ComponentProps<typeof DialogHeader>,
) => <DialogHeader data-slot="alert-dialog-header" {...props} />;

/**
 * Container for the answers of the alert dialog.
 *
 * Place {@link AlertDialogCancel} first and {@link AlertDialogAction} last.
 * On mobile, the buttons are stacked with the action on top.
 * On desktop, they are placed side by side with right alignment.
 */
export const AlertDialogFooter = ({
  className,
  ...props
}: ComponentProps<typeof DialogFooter>) => (
  <DialogFooter
    data-slot="alert-dialog-footer"
    className={cn("max-sm:gap-2", className)}
    {...props}
  />
);

/**
 * Title component for AlertDialog.
 *
 * Names the alert dialog for assistive technologies.
 * Phrase it as the question the user answers.
 * Required for accessibility.
 *
 * @example
 * ```tsx
 * <AlertDialogTitle>Archive this study?</AlertDialogTitle>
 * ```
 */
export const AlertDialogTitle = ({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Title>) => (
  <AlertDialogPrimitive.Title
    data-slot="alert-dialog-title"
    className={cn(dialogClasses.title, className)}
    {...props}
  />
);

/**
 * Description component for AlertDialog.
 *
 * Explains the consequences of the action below the {@link AlertDialogTitle}.
 * Screen readers announce it when the alert dialog opens.
 * Required for accessibility.
 *
 * @example
 * ```tsx
 * <AlertDialogDescription>
 *   Participants can no longer submit data.
 * </AlertDialogDescription>
 * ```
 */
export const AlertDialogDescription = ({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Description>) => (
  <AlertDialogPrimitive.Description
    data-slot="alert-dialog-description"
    className={cn(dialogClasses.description, className)}
    {...props}
  />
);

/**
 * Button that confirms the action of the alert dialog and closes it.
 *
 * Renders a {@link Button} and accepts all of its props.
 * Call `event.preventDefault()` in `onClick` to keep the alert dialog open, for example while a request is pending.
 *
 * @example
 * ```tsx
 * <AlertDialogAction intent="danger" onClick={deleteField}>
 *   Delete
 * </AlertDialogAction>
 * ```
 */
export const AlertDialogAction = (props: ButtonProps) => (
  <AlertDialogPrimitive.Action asChild>
    <Button data-slot="alert-dialog-action" {...props} />
  </AlertDialogPrimitive.Action>
);

/**
 * Button that closes the alert dialog without confirming the action.
 * Receives focus when the alert dialog opens, so pressing Enter right away is safe.
 *
 * Renders an outline {@link Button} and accepts all of its props.
 * The default label is "Cancel" and comes from the `alertDialog.cancel` message of `GroveProvider`.
 *
 * @example
 * ```tsx
 * <AlertDialogCancel />
 * ```
 *
 * @example
 * ```tsx
 * // custom label
 * <AlertDialogCancel>Keep editing</AlertDialogCancel>
 * ```
 */
export const AlertDialogCancel = ({
  variant = "outline",
  children,
  ...props
}: ButtonProps) => {
  const t = useGroveTranslations();
  return (
    <AlertDialogPrimitive.Cancel asChild>
      <Button data-slot="alert-dialog-cancel" variant={variant} {...props}>
        {children ?? t("alertDialog.cancel")}
      </Button>
    </AlertDialogPrimitive.Cancel>
  );
};
