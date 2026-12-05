//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { defaultFilter } from "cmdk";
import { isBoolean, isEqual, isUndefined } from "es-toolkit";
import { CheckIcon, ChevronsUpDownIcon, XIcon } from "lucide-react";
import { useComposedRefs } from "radix-ui/internal";
import {
  createContext,
  useCallback,
  use,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type ComponentProps,
  type RefObject,
} from "react";
import {
  type GroveTranslator,
  useGroveTranslations,
} from "@/messages/messages";
import { cn } from "@/utils/className";
import { reactNodeToText } from "@/utils/react";
import { useFollowedState } from "@/utils/react/useFollowedState";
import { Badge } from "../Badge";
import { Button } from "../Button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "../Command";
import {
  CommandListbox,
  focusListOnOpen,
  useTriggerLabelling,
} from "../Command/commandListbox";
import { PopoverContent, PopoverRoot, PopoverTrigger } from "../Popover";

interface MultiSelectCreateProp {
  /**
   * Callback fired when a new option is created.
   * The created value is already part of the selection at this point.
   * @param value - The value of the newly created option
   */
  onCreateOption?: (value: string) => void;
  /**
   * Function to customize how the "create" option appears in the list.
   * @param search - The current search term, without surrounding whitespace
   * @returns ReactNode to display
   */
  render?: (search: string) => ReactNode;
}

interface MultiSelectItemEntry {
  /**
   * Label of the badge in the trigger.
   */
  label: ReactNode;
  /**
   * Text of the item in the list, used to detect options that already exist.
   */
  text: string;
}

interface MultiSelectContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
  selectedValues: Set<string>;
  toggleValue: (value: string) => void;
  items: Map<string, MultiSelectItemEntry>;
  onItemAdded: (value: string, entry: MultiSelectItemEntry) => void;
  create: boolean | MultiSelectCreateProp | undefined;
  formatValue: ((value: string) => ReactNode) | undefined;
  triggerRef: RefObject<HTMLButtonElement | null>;
  generatedTriggerId: string;
}

const MultiSelectContext = createContext<MultiSelectContextType | null>(null);

const useMultiSelectContext = () => {
  const context = use(MultiSelectContext);
  if (context == null) {
    throw new Error(
      "useMultiSelectContext must be used within a MultiSelectContext",
    );
  }
  return context;
};

interface MultiSelectProps {
  children: ReactNode;
  /**
   * Controlled selected values. If provided, the component acts in a controlled manner.
   *
   * Changing the values to `undefined` clears the selection, so resetting a form field clears the select.
   */
  values?: string[];
  /**
   * Default selected values for uncontrolled usage.
   */
  defaultValues?: string[];
  /**
   * Callback fired when the selected values change.
   */
  onValuesChange?: (values: string[]) => void;
  /**
   * Enable creation of new options from the search term. Accepts three possible values:
   * - `true`: enables the create option with default behavior.
   * - `false`: disables the create option.
   * - `object`: allows customizing via `onCreateOption` callback and `render` function.
   *
   * The create option shows up while the search term matches neither the value nor the text of an existing option, ignoring case and surrounding whitespace.
   * Selecting it adds the search term to the selected values and clears the search.
   * A created value disappears from the list when it is deselected, unless you render a {@link MultiSelectItem} for it.
   * Requires the search input of {@link MultiSelectContent}, which is enabled by default.
   *
   * @default false
   */
  create?: boolean | MultiSelectCreateProp;
  /**
   * Function to format how a value without an item appears in the trigger badges and in the list.
   * Usually, it's useful when the value is created or its option no longer exists in the list.
   * Selected values without an item are only shown when `formatValue` or {@link MultiSelectProps#create|create} is set.
   *
   * @param value - The value without an item
   * @returns ReactNode to display
   */
  formatValue?: (value: string) => ReactNode;
}

/**
 * Transform the {@link MultiSelectProps#create|create} prop into a normalized object.
 * @returns Normalized create object, null if create is false.
 */
const normalizeCreateProp = (create: MultiSelectProps["create"]) => {
  if (isUndefined(create) || create === false) return null;
  if (create === true) return {};
  return create;
};

/**
 * Root component that provides context for building a multi-select input.
 *
 * Compose with {@link MultiSelectTrigger}, {@link MultiSelectValue}, and {@link MultiSelectContent}.
 *
 * @example
 * ```tsx
 * <MultiSelect>
 *   <MultiSelectTrigger className="w-full max-w-100">
 *     <MultiSelectValue placeholder="Select fruit..." />
 *   </MultiSelectTrigger>
 *   <MultiSelectContent>
 *     <MultiSelectGroup>
 *       <MultiSelectItem value="apple">Apple</MultiSelectItem>
 *       <MultiSelectItem value="banana">Banana</MultiSelectItem>
 *     </MultiSelectGroup>
 *   </MultiSelectContent>
 * </MultiSelect>
 * ```
 *
 * @example
 * ```tsx
 * // With create option enabled
 * <MultiSelect create>
 *   <MultiSelectTrigger>
 *     <MultiSelectValue placeholder="Select or create tags..." />
 *   </MultiSelectTrigger>
 *   <MultiSelectContent>
 *     <MultiSelectItem value="urgent">Urgent</MultiSelectItem>
 *   </MultiSelectContent>
 * </MultiSelect>
 * ```
 *
 * @example
 * ```tsx
 * // Controlled, with custom create option and formatValue
 * const [values, setValues] = useState<string[]>([]);
 *
 * <MultiSelect
 *   values={values}
 *   onValuesChange={setValues}
 *   create={{
 *     onCreateOption: (value) => console.log("Created:", value),
 *     render: (search) => `Add "${search}" as a new tag`,
 *   }}
 *   formatValue={(value) => `#${value}`}
 * >
 *   <MultiSelectTrigger>
 *     <MultiSelectValue placeholder="Select or create tags..." />
 *   </MultiSelectTrigger>
 *   <MultiSelectContent>
 *     <MultiSelectItem value="urgent">Urgent</MultiSelectItem>
 *   </MultiSelectContent>
 * </MultiSelect>
 * ```
 */
export const MultiSelect = ({
  children,
  values,
  defaultValues,
  onValuesChange,
  create,
  formatValue,
}: MultiSelectProps) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const generatedTriggerId = useId();
  const [currentValues, setCurrentValues] = useFollowedState({
    value: values,
    defaultValue: defaultValues,
    // Parents often pass a new array with the same values on every render.
    isEqual,
  });
  const [items, setItems] = useState(
    () => new Map<string, MultiSelectItemEntry>(),
  );

  const selectedValues = useMemo(() => new Set(currentValues), [currentValues]);

  const toggleValue = useCallback(
    (value: string) => {
      // Starts from the values in effect, so a controlled selection changed by the parent is never overwritten.
      const newSet = new Set(selectedValues);
      if (newSet.has(value)) {
        newSet.delete(value);
      } else {
        newSet.add(value);
      }
      const newValues = Array.from(newSet);
      setCurrentValues(newValues);
      onValuesChange?.(newValues);
    },
    [onValuesChange, selectedValues, setCurrentValues],
  );

  const onItemAdded = useCallback(
    (value: string, entry: MultiSelectItemEntry) => {
      setItems((prev) => {
        const prevEntry = prev.get(value);
        if (
          prevEntry &&
          prevEntry.label === entry.label &&
          prevEntry.text === entry.text
        ) {
          return prev;
        }
        return new Map(prev).set(value, entry);
      });
    },
    [],
  );

  const contextValue = useMemo(
    () => ({
      open,
      setOpen,
      selectedValues,
      toggleValue,
      items,
      onItemAdded,
      create,
      formatValue,
      triggerRef,
      generatedTriggerId,
    }),
    [
      create,
      formatValue,
      generatedTriggerId,
      items,
      onItemAdded,
      open,
      selectedValues,
      toggleValue,
    ],
  );

  return (
    <MultiSelectContext value={contextValue}>
      <PopoverRoot open={open} onOpenChange={setOpen}>
        {children}
      </PopoverRoot>
    </MultiSelectContext>
  );
};

interface MultiSelectTriggerProps extends Omit<
  ComponentProps<typeof Button>,
  "size" | "variant"
> {}

/**
 * Clickable trigger element that opens the selection popover.
 *
 * Renders like an input using the Button component. Place `MultiSelectValue` inside to show selected items.
 * Give it a label, for example with `Field`: the list and the search input are named after it.
 *
 * @example
 * ```tsx
 * <MultiSelectTrigger>
 *   <MultiSelectValue placeholder="Choose options..." />
 * </MultiSelectTrigger>
 * ```
 */
export const MultiSelectTrigger = ({
  role = "combobox",
  "aria-expanded": propsAriaExpanded,
  className,
  children,
  id,
  ref,
  ...props
}: MultiSelectTriggerProps) => {
  const { open, triggerRef, generatedTriggerId } = useMultiSelectContext();
  const mergedRef = useComposedRefs(triggerRef, ref);

  return (
    <PopoverTrigger asChild>
      <Button
        {...props}
        ref={mergedRef}
        // The list is labelled by the trigger, so the trigger always has an id.
        id={id ?? generatedTriggerId}
        data-slot="multi-select-trigger"
        role={role}
        size={null}
        variant={null}
        aria-expanded={propsAriaExpanded ?? open}
        className={cn(
          "group border-neutral-border bg-raised ring-offset-page placeholder:text-foreground-muted focus-ring invalid-state flex h-auto min-h-10 w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm",
          "*:[span]:line-clamp-1 *:[span]:text-left",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
      >
        {children}
        <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50 transition group-hover:opacity-80" />
      </Button>
    </PopoverTrigger>
  );
};

interface MultiSelectValueProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /**
   * Placeholder text to show when no items are selected.
   */
  placeholder?: string;
  /**
   * If true, clicking a badge removes that item from the selection.
   *
   * @default true
   */
  clickToRemove?: boolean;
  /**
   * Controls layout of badges:
   * - "wrap": always wrap to multiple lines as needed.
   * - "wrap-when-open": wrap only when the popover is open.
   * - "cutoff": single line with a "+N" badge for overflow.
   *
   * @default "wrap-when-open"
   */
  overflowBehavior?: "wrap" | "wrap-when-open" | "cutoff";
}

/**
 * Displays the current selection inside the trigger, with badges for each selected item.
 *
 * @example
 * ```tsx
 * <MultiSelectTrigger>
 *   <MultiSelectValue placeholder="Select tags..." overflowBehavior="cutoff" />
 * </MultiSelectTrigger>
 * ```
 */
export const MultiSelectValue = ({
  placeholder,
  clickToRemove = true,
  className,
  overflowBehavior = "wrap-when-open",
  ...props
}: MultiSelectValueProps) => {
  const { selectedValues, toggleValue, items, open, create, formatValue } =
    useMultiSelectContext();
  // Values without an item are created ones, or ones that need formatValue to be displayed.
  const showValuesWithoutItem = !!create || formatValue !== undefined;
  const [overflowAmount, setOverflowAmount] = useState(0);
  const valueRef = useRef<HTMLDivElement>(null);
  const overflowRef = useRef<HTMLDivElement>(null);

  const shouldWrap =
    overflowBehavior === "wrap" ||
    (overflowBehavior === "wrap-when-open" && open);

  const checkOverflow = useCallback(() => {
    if (valueRef.current == null) return;

    const containerElement = valueRef.current;
    const overflowElement = overflowRef.current;
    const items = containerElement.querySelectorAll<HTMLElement>(
      "[data-selected-item]",
    );

    if (overflowElement != null) overflowElement.style.display = "none";
    items.forEach((child) => child.style.removeProperty("display"));
    let amount = 0;
    for (let i = items.length - 1; i >= 0; i--) {
      const child = items[i];
      if (child == null) continue;
      if (containerElement.scrollWidth <= containerElement.clientWidth) {
        break;
      }
      amount = items.length - i;
      child.style.display = "none";
      overflowElement?.style.removeProperty("display");
    }
    // The state reflects a DOM measurement and must be synchronized after layout.
    setOverflowAmount(amount);
  }, []);

  useLayoutEffect(() => {
    checkOverflow();
  }, [selectedValues, checkOverflow, shouldWrap]);

  const handleResize = (node: HTMLDivElement) => {
    valueRef.current = node;

    const observer = new ResizeObserver(checkOverflow);
    observer.observe(node);

    return () => {
      observer.disconnect();
      valueRef.current = null;
    };
  };

  if (selectedValues.size === 0 && placeholder) {
    return (
      <span
        data-slot="multi-select-value"
        className="text-foreground-muted w-full min-w-0 overflow-hidden font-normal"
      >
        {placeholder}
      </span>
    );
  }

  return (
    <div
      {...props}
      data-slot="multi-select-value"
      ref={handleResize}
      className={cn(
        "flex w-full gap-1.5 overflow-hidden",
        shouldWrap && "h-full flex-wrap",
        className,
      )}
    >
      {Array.from(selectedValues)
        .filter((value) => showValuesWithoutItem || items.has(value))
        .map((value) => (
          <Badge
            variant="subtle"
            data-selected-item
            className="group/badge flex items-center gap-1"
            key={value}
            onClick={
              clickToRemove
                ? (event) => {
                    event.stopPropagation();
                    toggleValue(value);
                  }
                : undefined
            }
          >
            {items.get(value)?.label ?? formatValue?.(value) ?? value}
            {clickToRemove && (
              <XIcon className="size-2.5 stroke-3 opacity-50 transition group-hover/badge:opacity-100" />
            )}
          </Badge>
        ))}
      <Badge
        variant="subtle"
        ref={overflowRef}
        className={cn((overflowAmount <= 0 || shouldWrap) && "hidden")}
      >
        +{overflowAmount}
      </Badge>
    </div>
  );
};

interface MultiSelectContentProps extends Omit<
  ComponentProps<typeof Command>,
  "children"
> {
  /**
   * Enable or disable the search input. Accepts three possible values:
   * - `true`: shows a search input with default placeholder and empty message.
   * - `false`: disables the search input.
   * - `object`: allows customizing the `placeholder` and `emptyMessage`.
   *
   * @default true
   */
  search?: boolean | { placeholder?: string; emptyMessage?: string };
  children: ReactNode;
}

/**
 * Transform the {@link MultiSelectContentProps#search|search} prop into a normalized object with default values for
 * placeholder and emptyMessage. Returns null if search is false.
 */
const normalizeSearchProp = (
  search: MultiSelectContentProps["search"],
  t: GroveTranslator,
) => {
  const defaultSearchParams = {
    placeholder: t("multiSelect.searchPlaceholder"),
    emptyMessage: t("multiSelect.empty"),
  };

  if (isUndefined(search)) return defaultSearchParams;
  if (isBoolean(search)) {
    if (search) return defaultSearchParams;
    return null;
  }

  return {
    placeholder: search.placeholder ?? defaultSearchParams.placeholder,
    emptyMessage: search.emptyMessage ?? defaultSearchParams.emptyMessage,
  };
};

/**
 * Unique key used internally to identify the "create new option" item.
 * @internal
 */
const multiSelectCreateKey = "CREATE-NEW-OPTION:multi-select-unique-key-123";

const normalizeOptionText = (text: string) => text.trim().toLowerCase();

/**
 * These items are not part of a group, because cmdk would then sort them before options without a group.
 * After a MultiSelectGroup, they take the inset of its items instead, so the list looks like one group.
 */
const createItemClassName = cn(
  "[[cmdk-group]~&]:mx-1 [[cmdk-group]~&]:last:mb-1",
  // Replaces the top padding of a group that the search hides.
  "[[cmdk-group][hidden]+&]:mt-1",
  // Takes back the bottom padding of the last visible group.
  "[&:is([cmdk-group]:not([hidden])+*,[cmdk-group]:not([hidden])~[cmdk-group]+*)]:-mt-1",
);

interface MultiSelectCreateItemsProps extends MultiSelectCreateProp {
  search: string;
  /**
   * Fired after the search term is added to the selection.
   */
  onCreated: () => void;
}

/**
 * Renders the created values, which have no item of their own, and the "create new option" item.
 */
const MultiSelectCreateItems = ({
  search,
  onCreated,
  onCreateOption,
  render,
}: MultiSelectCreateItemsProps) => {
  const t = useGroveTranslations();
  const { selectedValues, items, toggleValue, formatValue } =
    useMultiSelectContext();

  const valuesWithoutItem = Array.from(selectedValues).filter(
    (value) => !items.has(value),
  );

  const searchTerm = search.trim();
  const normalizedSearchTerm = normalizeOptionText(searchTerm);
  const optionExists =
    valuesWithoutItem.some(
      (value) => normalizeOptionText(value) === normalizedSearchTerm,
    ) ||
    Array.from(items).some(
      ([value, { text }]) =>
        normalizeOptionText(value) === normalizedSearchTerm ||
        normalizeOptionText(text) === normalizedSearchTerm,
    );

  return (
    <>
      {valuesWithoutItem.map((value) => {
        const label = formatValue?.(value) ?? value;
        return (
          <CommandItem
            key={value}
            aria-checked
            value={value}
            keywords={[reactNodeToText(label)]}
            className={createItemClassName}
            onSelect={() => toggleValue(value)}
          >
            <CheckIcon className="size-4" />
            {label}
          </CommandItem>
        );
      })}
      {searchTerm !== "" && !optionExists && (
        <CommandItem
          value={multiSelectCreateKey}
          className={createItemClassName}
          onSelect={() => {
            toggleValue(searchTerm);
            onCreateOption?.(searchTerm);
            onCreated();
          }}
        >
          {/* Keeps the label aligned with the labels of the other items. */}
          <CheckIcon className="size-4 opacity-0" />
          {render?.(searchTerm) ??
            t("multiSelect.create", { value: searchTerm })}
        </CommandItem>
      )}
    </>
  );
};

interface MultiSelectCommandProps extends ComponentProps<typeof Command> {
  search: ReturnType<typeof normalizeSearchProp>;
  listRef: RefObject<HTMLDivElement | null>;
}

/**
 * The visible list.
 * It is unmounted with the popover, so the search term starts empty every time the popover opens.
 * It opens on the first selected item and is named after the trigger.
 */
const MultiSelectCommand = ({
  search,
  listRef,
  children,
  filter,
  ...props
}: MultiSelectCommandProps) => {
  const {
    create: createProp,
    triggerRef,
    items,
    selectedValues,
  } = useMultiSelectContext();
  const create = normalizeCreateProp(createProp);
  const [searchTerm, setSearchTerm] = useState("");
  const trigger = useTriggerLabelling(triggerRef);
  // Items register in the order of the list, and created options come after them.
  const listedValues = [...items.keys(), ...(create ? selectedValues : [])];
  const firstSelectedValue = listedValues.find((value) =>
    selectedValues.has(value),
  );

  return (
    <Command
      // Names the search input; without a label on the trigger, the empty label would hide the placeholder.
      label={trigger.label ?? search?.placeholder}
      defaultValue={firstSelectedValue?.trim()}
      {...props}
      filter={(value, searchValue, keywords) => {
        // Keeps the create item in the list for every search term, after the matching options.
        if (value === multiSelectCreateKey) return 0.0001;
        return (filter ?? defaultFilter)(
          // Users search for the text they see, not for the value, which can be an identifier.
          items.get(value)?.text ?? value,
          // Surrounding whitespace is ignored like for the created value, so an existing option is found instead.
          create ? searchValue.trim() : searchValue,
          keywords,
        );
      }}
    >
      {search && (
        <CommandInput
          placeholder={search.placeholder}
          // The search term is only controlled to clear it after an option is created.
          {...(create && { value: searchTerm, onValueChange: setSearchTerm })}
        />
      )}
      <CommandListbox listRef={listRef} trigger={trigger}>
        {search && <CommandEmpty>{search.emptyMessage}</CommandEmpty>}
        {children}
        {create && (
          <MultiSelectCreateItems
            {...create}
            search={searchTerm}
            onCreated={() => setSearchTerm("")}
          />
        )}
      </CommandListbox>
    </Command>
  );
};

/**
 * Popover content that renders the `Command`-based searchable list of items.
 *
 * Automatically includes the create option if enabled via the parent MultiSelect component.
 *
 * @example
 * ```tsx
 * <MultiSelectContent search={{ placeholder: "Search fruits...", emptyMessage: "Nothing found" }}>
 *   <MultiSelectGroup>
 *     <MultiSelectItem value="apple">Apple</MultiSelectItem>
 *   </MultiSelectGroup>
 * </MultiSelectContent>
 * ```
 *
 * @example
 * ```tsx
 * // Without search field
 * <MultiSelectContent search={false}>
 *   <MultiSelectItem value="a">A</MultiSelectItem>
 * </MultiSelectContent>
 * ```
 */
export const MultiSelectContent = ({
  search = true,
  children,
  ...props
}: MultiSelectContentProps) => {
  const t = useGroveTranslations();
  const searchObject = normalizeSearchProp(search, t);
  const listRef = useRef<HTMLDivElement>(null);
  return (
    <>
      {/* Render a hidden list of children, so the effect on the MultiSelectItem fires */}
      <div className="hidden" aria-hidden="true">
        <Command aria-hidden="true" tabIndex={-1}>
          <CommandList aria-hidden="true" tabIndex={-1}>
            {children}
          </CommandList>
        </Command>
      </div>
      <PopoverContent
        className="min-w-(--radix-popover-trigger-width) p-0"
        onOpenAutoFocus={(event) => {
          // Without a search input, the list takes focus and is operated with the arrow keys.
          if (!searchObject) focusListOnOpen(event, listRef.current);
        }}
      >
        <MultiSelectCommand {...props} search={searchObject} listRef={listRef}>
          {children}
        </MultiSelectCommand>
      </PopoverContent>
    </>
  );
};

interface MultiSelectItemProps extends Omit<
  ComponentProps<typeof CommandItem>,
  "value"
> {
  /**
   * The unique value for this item within the selection.
   */
  value: string;
  /**
   * Optional custom label to show in the trigger badge (different from the list label).
   */
  badgeLabel?: ReactNode;
  /**
   * Optional callback fired when this item is selected or deselected.
   */
  onSelect?: (value: string) => void;
}

/**
 * Selectable item within the list. Toggles inclusion in the selection.
 * Selected items have `aria-checked="true"`, while `aria-selected` marks the highlighted one.
 *
 * @example
 * ```tsx
 * <MultiSelectItem value="apple">Apple</MultiSelectItem>
 * ```
 *
 * @example
 * ```tsx
 * <MultiSelectItem value="us" badgeLabel={<span>United States</span>}>
 *   USA
 * </MultiSelectItem>
 * ```
 */
export const MultiSelectItem = ({
  value,
  children,
  badgeLabel,
  onSelect,
  ...props
}: MultiSelectItemProps) => {
  const { toggleValue, selectedValues, onItemAdded } = useMultiSelectContext();
  const isSelected = selectedValues.has(value);
  const checkIconRef = useRef<SVGSVGElement>(null);

  // Registers before paint, so the trigger never shows a selected value without its label.
  useLayoutEffect(() => {
    // Reads the rendered text, which also covers children that are components.
    const item = checkIconRef.current?.closest("[cmdk-item]");
    // An item hidden by the search renders nothing, its copy in the hidden list registers it.
    if (!item) return;
    onItemAdded(value, {
      label: badgeLabel ?? children,
      text: item.textContent,
    });
  }, [value, children, onItemAdded, badgeLabel]);

  return (
    <CommandItem
      // cmdk marks the highlighted item with aria-selected, so the chosen ones are marked as checked.
      aria-checked={isSelected}
      {...props}
      // Identifies the item by its value, so items with the same text stay apart.
      value={value}
      onSelect={() => {
        toggleValue(value);
        onSelect?.(value);
      }}
    >
      <CheckIcon
        ref={checkIconRef}
        className={cn("size-4", isSelected ? "opacity-100" : "opacity-0")}
      />
      {children}
    </CommandItem>
  );
};

/**
 * Group wrapper for grouping related `MultiSelectItem`s under a heading.
 *
 * @example
 * ```tsx
 * <MultiSelectGroup heading="Fruits">
 *   <MultiSelectItem value="apple">Apple</MultiSelectItem>
 * </MultiSelectGroup>
 * ```
 */
export const MultiSelectGroup = (
  props: ComponentProps<typeof CommandGroup>,
) => <CommandGroup {...props} />;

/**
 * Visual separator between groups or sections in the list.
 *
 * @example
 * ```tsx
 * <>
 *   <MultiSelectGroup heading="A" />
 *   <MultiSelectSeparator />
 *   <MultiSelectGroup heading="B" />
 * </>
 * ```
 */
export const MultiSelectSeparator = (
  props: ComponentProps<typeof CommandSeparator>,
) => <CommandSeparator {...props} />;
