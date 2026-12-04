//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { OTPInput, OTPInputContext } from "input-otp";
import { Minus } from "lucide-react";
import { type ComponentProps, use } from "react";
import { cn } from "@/utils/className";
import { times } from "@/utils/misc";

/**
 * Root component for the OTP input.
 *
 * Provides the main container and context for the OTP input fields.
 * Controls behavior like focusing, keyboard navigation, and value management.
 *
 * @example
 * ```tsx
 * <InputOTPRoot maxLength={2}>
 *   <InputOTPGroup>
 *     <InputOTPSlot index={0} />
 *     <InputOTPSlot index={1} />
 *   </InputOTPGroup>
 * </InputOTPRoot>
 * ```
 */
export const InputOTPRoot = ({
  className,
  containerClassName,
  ...props
}: ComponentProps<typeof OTPInput>) => (
  <OTPInput
    data-slot="input-otp"
    containerClassName={cn(
      "group/input-otp flex items-center gap-1.5 has-disabled:opacity-50",
      containerClassName,
    )}
    className={cn("disabled:cursor-not-allowed", className)}
    {...props}
  />
);

/**
 * Group component for OTP input slots.
 *
 * Used to organize OTP input slots into logical groups.
 * Useful for formatting OTP codes with visual separators between groups.
 *
 * @example
 * ```tsx
 * <InputOTPRoot maxLength={6}>
 *   <InputOTPGroup>
 *     <InputOTPSlot index={0} />
 *     <InputOTPSlot index={1} />
 *     <InputOTPSlot index={2} />
 *   </InputOTPGroup>
 *   <InputOTPSeparator />
 *   <InputOTPGroup>
 *     <InputOTPSlot index={3} />
 *     <InputOTPSlot index={4} />
 *     <InputOTPSlot index={5} />
 *   </InputOTPGroup>
 * </InputOTPRoot>
 * ```
 */
export const InputOTPGroup = ({
  className,
  ...props
}: ComponentProps<"div">) => (
  <div
    data-slot="input-otp-group"
    className={cn("flex items-center", className)}
    {...props}
  />
);

type InputOTPSlotProps = ComponentProps<"div"> & { index: number };

/**
 * Individual input slot for a single character in the OTP input.
 *
 * Displays the entered character and visual feedback when active.
 * Shows a blinking caret when the slot is focused but empty.
 * Automatically applies border radius to the first and last slots in a group.
 *
 * @example
 * ```tsx
 * <InputOTPSlot index={0} />
 * ```
 */
export const InputOTPSlot = ({
  index,
  className,
  ...props
}: InputOTPSlotProps) => {
  const inputOTPContext = use(OTPInputContext);
  const slot = inputOTPContext.slots[index];
  if (slot == null) {
    throw new RangeError(`No OTP slot exists at index ${index}.`);
  }
  const { char, hasFakeCaret, isActive } = slot;

  return (
    <div
      data-slot="input-otp-slot"
      className={cn(
        "flex items-center justify-center border-neutral-border relative size-10 border-y border-r text-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md",
        // The hidden input of InputOTPRoot carries aria-invalid, so the slots follow it.
        "group-has-aria-invalid/input-otp:border-danger-solid",
        isActive &&
          "ring-focus group-has-aria-invalid/input-otp:ring-danger-text z-10 ring-2",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink bg-foreground h-4 w-px duration-1000" />
        </div>
      )}
    </div>
  );
};

/**
 * Visual separator component for OTP input groups.
 *
 * Used to visually separate groups of OTP input slots.
 * Includes proper accessibility attributes for screen readers.
 *
 * @example
 * ```tsx
 * <InputOTPRoot>
 *   <InputOTPGroup>
 *     ...
 *   </InputOTPGroup>
 *   <InputOTPSeparator />
 *   <InputOTPGroup>
 *     ...
 *   </InputOTPGroup>
 * </InputOTPRoot>
 * ```
 */
export const InputOTPSeparator = ({ ...props }: ComponentProps<"div">) => (
  <div data-slot="input-otp-separator" role="separator" {...props}>
    <Minus className="text-foreground-muted w-4" />
  </div>
);

type InputOTPProps = Omit<ComponentProps<typeof OTPInput>, "render">;

/**
 * A component for handling one-time password (OTP) input.
 * Built on top of [input-otp](https://github.com/guilhermerodz/input-otp#otpinput).
 *
 * @example
 * ```tsx
 * // Basic usage
 * <InputOTP
 *   maxLength={6}
 *   onComplete={(code) => verifyCode(code)}
 * />
 * ```
 *
 * @example
 * ```tsx
 * // With separator
 * <InputOTPRoot maxLength={6}>
 *   <InputOTPGroup>
 *     <InputOTPSlot index={0} />
 *     <InputOTPSlot index={1} />
 *     <InputOTPSlot index={2} />
 *   </InputOTPGroup>
 *   <InputOTPSeparator />
 *   <InputOTPGroup>
 *     <InputOTPSlot index={3} />
 *     <InputOTPSlot index={4} />
 *     <InputOTPSlot index={5} />
 *   </InputOTPGroup>
 * </InputOTPRoot>
 * ```
 */
export const InputOTP = ({ maxLength, ...props }: InputOTPProps) => (
  <InputOTPRoot maxLength={maxLength} {...props}>
    <InputOTPGroup>
      {times(maxLength, (index) => (
        <InputOTPSlot index={index} key={index} />
      ))}
    </InputOTPGroup>
  </InputOTPRoot>
);
