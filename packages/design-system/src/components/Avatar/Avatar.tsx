//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentProps, type ReactNode, useState } from "react";
import { cn } from "@/utils/className";
import { isEmpty } from "@/utils/misc";

type AvatarProps = VariantProps<typeof avatarVariance> &
  ComponentProps<"div"> & {
    /**
     * The source URL of the avatar image.
     * If provided, the image will be displayed.
     * If the image fails to load, the fallback content will be shown.
     */
    src?: string | null;
    /**
     * Custom fallback content to display when:
     * - No src is provided
     * - The image fails to load
     * - The name is not provided
     *
     * Initials from the name will be used as fallback if provided.
     */
    fallback?: ReactNode;
    /**
     * The name associated with the avatar.
     * Used for:
     * - Generating fallback initials when no fallback is provided
     * - Setting the alt text for the image
     */
    name?: string | null;
    /**
     * Overlay content to render on top of the avatar.
     * Can be any ReactNode - badges, status indicators, icons, etc.
     * Positioned absolutely within the avatar container.
     */
    overlay?: ReactNode;
    /**
     * How the image should be resized to fit its container.
     * - `cover`: Image covers the entire container, may be cropped.
     * - `contain`: Image fits within the container, may have empty space.
     *
     * @default "cover"
     */
    objectFit?: "cover" | "contain";
  };

type ImageStatus = "loading" | "loaded" | "error";

/**
 * Extracts initials from a given name string.
 * For full names, returns first letters of first and last name.
 * For single names, returns first two letters.
 */
export const getInitials = (value: string) => {
  const words = value.trim().split(" ");
  if (isEmpty(words)) return "";
  if (words.length === 1)
    return words.at(0)?.substring(0, 2).toLocaleUpperCase() ?? "";
  const nameLetter = words.at(0)?.at(0) ?? "";
  const surnameLetter = words.at(-1)?.at(0) ?? "";
  return `${nameLetter}${surnameLetter}`.toLocaleUpperCase();
};

export const avatarVariants = {
  /**
   * Affects width, height, and font size.
   * - `sm`: 32px with smaller text.
   * - `default`: 48px with base text.
   * - `lg`: 64px with larger text.
   *
   * @default "default"
   */
  size: {
    sm: "size-8 text-xs",
    default: "size-12",
    lg: "size-16 text-xl",
  },
};

export const avatarVariance = cva("relative flex shrink-0", {
  variants: avatarVariants,
  defaultVariants: {
    size: "default",
  },
});

/**
 * Avatar component that displays a user's profile picture or fallback content.
 * Supports different sizes and can show either an image, custom fallback content,
 * or automatically generated initials from a name.
 *
 * @example
 * ```tsx
 * // Basic usage with image
 * <Avatar src="/path/to/image.jpg" name="John Doe" />
 * ```
 *
 * @example
 * ```tsx
 * // With custom fallback
 * <Avatar name="John Doe" fallback={<UserIcon />} />
 * ```
 *
 * @example
 * ```tsx
 * // With overlay (e.g., status badge)
 * <Avatar name="John Doe" overlay={<Badge variant="success" />} />
 * ```
 *
 * @example
 * ```tsx
 * // Different sizes
 * <Avatar size="sm" name="John Doe" />
 * <Avatar size="default" name="John Doe" />
 * <Avatar size="lg" name="John Doe" />
 * ```
 */
export const Avatar = ({
  className,
  src,
  fallback,
  size = "default",
  name,
  overlay,
  objectFit = "cover",
  ...props
}: AvatarProps) => {
  const [imageStatus, setImageStatus] = useState<ImageStatus>("loading");
  const [prevSrc, setPrevSrc] = useState(src);

  if (src !== prevSrc) {
    setPrevSrc(src);
    setImageStatus("loading");
  }

  let fallbackContent = fallback;
  if (imageStatus === "loaded") fallbackContent = null;
  else if (name) fallbackContent = getInitials(name);

  return (
    <div
      data-slot="avatar"
      data-size={size}
      className={cn(avatarVariance({ size }), className)}
      {...props}
    >
      <div className="relative size-full overflow-hidden rounded-full">
        {src && imageStatus !== "error" ? (
          <img
            data-slot="avatar-image"
            className={cn(
              "absolute inset-0 aspect-square size-full",
              objectFit === "cover" ? "object-cover" : "object-contain",
              imageStatus === "loading" && "opacity-0",
            )}
            src={src}
            onLoad={() => setImageStatus("loaded")}
            onError={() => setImageStatus("error")}
            alt={[name, "avatar"].filter(Boolean).join(" ")}
          />
        ) : null}
        {fallbackContent ? (
          <div
            data-slot="avatar-fallback"
            className="bg-neutral-subtle flex size-full items-center justify-center rounded-full"
          >
            {fallbackContent}
          </div>
        ) : null}
      </div>
      {overlay ? <div className="absolute inset-0">{overlay}</div> : null}
    </div>
  );
};
