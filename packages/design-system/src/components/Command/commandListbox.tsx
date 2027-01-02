//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { useCommandState } from "cmdk";
import {
  type ReactNode,
  type RefObject,
  useLayoutEffect,
  useState,
} from "react";
import { CommandList } from "./Command";

/**
 * Internal helpers that let a `Command` list act as the listbox of a select.
 * They are not exported from the package.
 *
 * @internal
 */

const getTextOfElements = (ids: string) =>
  ids
    .split(/\s+/)
    .map((id) => document.getElementById(id)?.textContent.trim())
    .filter(Boolean)
    .join(" ");

/**
 * Returns the label text of an element: the text of the elements in its `aria-labelledby`, its `aria-label`,
 * or the text of its `label` elements.
 * Unlike the accessible name, it never falls back to the content of the element.
 */
const getElementLabel = (element: HTMLElement | null) => {
  if (!element) return undefined;

  const labelledBy = element.getAttribute("aria-labelledby");
  const labelledByText = labelledBy ? getTextOfElements(labelledBy) : "";
  if (labelledByText) return labelledByText;

  const ariaLabel = element.getAttribute("aria-label")?.trim();
  if (ariaLabel) return ariaLabel;

  const labels =
    element instanceof HTMLButtonElement ? Array.from(element.labels) : [];
  const labelsText = labels
    .map((label) => label.textContent.trim())
    .filter(Boolean)
    .join(" ");
  return labelsText || undefined;
};

/**
 * Reads the id and the label of the select trigger when the list opens,
 * so the list and the search input can be named after the trigger.
 * The label is undefined when the trigger has no label of its own.
 */
export const useTriggerLabelling = (
  triggerRef: RefObject<HTMLElement | null>,
) => {
  const [labelling, setLabelling] = useState<{
    id?: string;
    label?: string;
  }>({});

  useLayoutEffect(() => {
    const trigger = triggerRef.current;
    // The state reflects the DOM of the trigger, which is only available after layout.
    const id = trigger?.id;
    setLabelling({
      id: id === "" ? undefined : id,
      label: getElementLabel(trigger),
    });
  }, [triggerRef]);

  return labelling;
};

/**
 * Moves focus to the list when a popover without a search input opens, instead of its first focusable element.
 */
export const focusListOnOpen = (event: Event, list: HTMLElement | null) => {
  if (!list) return;
  event.preventDefault();
  // cmdk always renders the list with a tabindex of -1.
  // Without anything to tab to, Tab would leave the popover open and lose the focus.
  list.tabIndex = 0;
  list.focus({ preventScroll: true });
};

interface CommandActiveDescendantProps {
  listRef: RefObject<HTMLElement | null>;
}

/**
 * Points `aria-activedescendant` of the list and the search input at the highlighted item.
 * cmdk leaves it out until the highlight moves, and after a search it points at the item highlighted before.
 * Renders nothing; it comes after `CommandList`, so the items are in the DOM when it runs.
 */
const CommandActiveDescendant = ({ listRef }: CommandActiveDescendantProps) => {
  const value = useCommandState((state) => state.value);
  const selectedItemId = useCommandState((state) => state.selectedItemId);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const item = Array.from(
      list.querySelectorAll<HTMLElement>("[cmdk-item]"),
    ).find((element) => element.dataset.value === value);
    const input = list
      .closest("[cmdk-root]")
      ?.querySelector<HTMLElement>("[cmdk-input]");
    [list, input].forEach((element) => {
      if (item) element?.setAttribute("aria-activedescendant", item.id);
      // No item is highlighted when the search has no results.
      else element?.removeAttribute("aria-activedescendant");
    });
    // cmdk renders the attribute from selectedItemId, so it is corrected after each change of it.
  }, [listRef, selectedItemId, value]);

  return null;
};

interface CommandListboxProps {
  listRef: RefObject<HTMLDivElement | null>;
  /**
   * The id and the label of the trigger, from {@link useTriggerLabelling}.
   */
  trigger: ReturnType<typeof useTriggerLabelling>;
  children: ReactNode;
}

/**
 * The `CommandList` of a select, named after its trigger.
 */
export const CommandListbox = ({
  listRef,
  trigger,
  children,
}: CommandListboxProps) => (
  <>
    <CommandList
      ref={listRef}
      // cmdk renders the label as aria-label of the list.
      // The trigger is only referenced without a label, because a referenced combobox lends its value, not its label.
      label={trigger.label}
      aria-labelledby={trigger.label ? undefined : trigger.id}
      // The highlighted item shows where the focus is.
      className="outline-hidden"
    >
      {children}
    </CommandList>
    <CommandActiveDescendant listRef={listRef} />
  </>
);
