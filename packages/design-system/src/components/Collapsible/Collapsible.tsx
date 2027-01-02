//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Slot, Collapsible as CollapsiblePrimitive } from "radix-ui";
import { useComposedRefs } from "radix-ui/internal";
import { type ComponentProps, useLayoutEffect, useRef } from "react";
import { cn } from "@/utils/className";
import type { AsChildProp } from "@/utils/misc";

/**
 * Primitive component for collapsible content. Root provides state.
 *
 * Renders fully accessible and animated collapsible, with no styles besides necessary.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <CollapsibleRoot>
 *   <CollapsibleTrigger>Toggle</CollapsibleTrigger>
 *   <CollapsibleContent>Content to collapse</CollapsibleContent>
 * </CollapsibleRoot>
 * ```
 *
 * @example
 * ```tsx
 * // With button and content styles
 * <CollapsibleRoot>
 *   <CollapsibleTrigger asChild>
 *     <Button>Trigger me</Button>
 *   </CollapsibleTrigger>
 *   <CollapsibleContent>
 *     <div className="p-5 bg-neutral-solid">Content to collapse</div>
 *   </CollapsibleContent>
 * </CollapsibleRoot>
 * ```
 */
export const CollapsibleRoot = (
  props: ComponentProps<typeof CollapsiblePrimitive.Root>,
) => <CollapsiblePrimitive.Root data-slot="collapsible-root" {...props} />;

/**
 * Button that toggles the collapsible.
 *
 * @example
 * ```tsx
 * <CollapsibleTrigger asChild>
 *   <Button>Trigger me</Button>
 * </CollapsibleTrigger>
 * ```
 */
export const CollapsibleTrigger = CollapsiblePrimitive.Trigger;

export interface CollapsibleRootProps extends ComponentProps<"div"> {
  asChild?: AsChildProp;
  "data-state"?: "open" | "closed";
}

/**
 * Hides closed content, but lets the page search of the browser find it and open it through its trigger.
 * React writes `hidden` as a boolean attribute, so the hook sets it on the element.
 */
const useHiddenUntilFound = (isClosed: boolean) => {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const content = ref.current?.firstElementChild;
    if (!isClosed || !(content instanceof HTMLElement)) return undefined;
    // Hidden content has no width, so a parent that fits its content would get narrower.
    content.style.containIntrinsicWidth = `${content.scrollWidth}px`;
    content.setAttribute("hidden", "until-found");
    const open = () => {
      const root = ref.current?.parentElement?.closest("[data-state]");
      root?.querySelector<HTMLElement>("[aria-expanded=false]")?.click();
    };
    content.addEventListener("beforematch", open);
    return () => {
      content.removeAttribute("hidden");
      content.removeEventListener("beforematch", open);
    };
  }, [isClosed]);
  return ref;
};

/**
 * Primitive component providing collapsing animation.
 * Mostly unstyled, provided just essential styles for collapsing.
 *
 * Collapse relies on animating `grid-template-rows`.
 * `1fr` when visible, `0fr` when hidden.
 * This approach guarantees performant transition and animation from 0 to max height.
 *
 * Closed content stays mounted and gets `hidden="until-found"` at the end of the closing animation.
 * This removes it from the tab order and from the accessibility tree,
 * while the page search of the browser and links to a fragment still find it and open it.
 * When the user prefers reduced motion, content opens and closes without a transition.
 *
 * @example
 * ```tsx
 * <CollapsibleContentRoot>
 *   <CollapsibleContentInner>
 *     Content to collapse
 *   </CollapsibleContentInner>
 * </CollapsibleContentRoot>
 * ```
 */
export const CollapsibleContentRoot = ({
  className,
  asChild = false,
  ref,
  ...props
}: CollapsibleRootProps) => {
  const contentRef = useHiddenUntilFound(props["data-state"] === "closed");
  const composedRef = useComposedRefs(contentRef, ref);
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      ref={composedRef}
      data-slot="collapsible-content-root"
      className={cn(
        "grid !transition-all motion-reduce:transition-none! data-[state=closed]:grid-cols-[minmax(0,1fr)] data-[state=closed]:grid-rows-[0fr] data-[state=open]:grid-rows-[1fr]",
        className,
      )}
      {...props}
    />
  );
};

export interface CollapsibleContentProps extends ComponentProps<"div"> {
  asChild?: AsChildProp;
}

/**
 * Content container for CollapsibleContentRoot.
 * It just renders div with hidden overflow, but this structure
 * is necessary for collapsing to work.
 *
 * @remarks
 * If you want to add padding or margin to the content,
 * make sure to add it to the children of `CollapsibleContentInner`.
 *
 * @example
 * ```tsx
 * <CollapsibleContentRoot>
 *   <CollapsibleContentInner>
 *     <div className="p-5">Content to collapse</div>
 *   </CollapsibleContentInner>
 * </CollapsibleContentRoot>
 * ```
 */
export const CollapsibleContentInner = ({
  className,
  asChild = false,
  ...props
}: CollapsibleContentProps) => {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="collapsible-content-inner"
      className={cn(
        // Closing content stays visible until the end of the transition.
        "overflow-hidden transition-[content-visibility] transition-discrete motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
};

/**
 * Shows collapsed content. Has to be used within CollapsibleRoot.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <CollapsibleContent>Content to collapse</CollapsibleContent>
 * ```
 *
 * @example
 * ```tsx
 * // With content styles
 * <CollapsibleContent>
 *   <div className="p-5 bg-neutral-solid">Content to collapse</div>
 * </CollapsibleContent>
 * ```
 */
export const CollapsibleContent = ({
  children,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Content>) => (
  <CollapsiblePrimitive.Content asChild forceMount {...props}>
    <CollapsibleContentRoot>
      <CollapsibleContentInner>{children}</CollapsibleContentInner>
    </CollapsibleContentRoot>
  </CollapsiblePrimitive.Content>
);
