//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { isDate, set } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  type ChevronProps,
  type DateRange,
  DayPicker,
  type DayPickerProps,
  type PropsSingle,
  type PropsSingleRequired,
} from "react-day-picker";
import { buttonVariance } from "@/components/Button";
import { useGroveTranslations } from "@/messages/messages";
import { useSelectionIntent } from "@/theme/selectionIntent";
import { cn } from "@/utils/className";

const CalendarChevron = ({ orientation, ...props }: ChevronProps) =>
  orientation === "left" ? (
    <ChevronLeft {...props} className="size-4" />
  ) : (
    <ChevronRight {...props} className="size-4" />
  );

/**
 * Internal time picker component for the Calendar.
 *
 * Allows selecting hours and minutes to complement the date selection.
 * Used when the Calendar component has showTimePicker enabled.
 *
 * @internal
 */
const TimePicker = ({
  selected,
  onSelect,
  label,
}: Pick<PropsSingle | PropsSingleRequired, "selected" | "onSelect"> & {
  label: string;
}) => {
  const value = isDate(selected) ? selected : undefined;
  return (
    <div className="flex items-center justify-center pb-3">
      <input
        type="time"
        aria-label={label}
        data-testid="dateInput"
        value={value?.toTimeString().slice(0, 5) ?? ""}
        onChange={(event) => {
          event.stopPropagation();
          event.preventDefault();
          const stringStamp = event.currentTarget.value;
          const hours = parseInt(stringStamp.slice(0, 2));
          const minutes = parseInt(stringStamp.slice(3, 5));
          const newDate = new Date(value?.getTime() ?? Date.now());
          newDate.setHours(hours, minutes);
          // @ts-expect-error day-picker expects no ChangeEvent, but that's a fair tradeoff for simpler types
          onSelect?.(newDate, newDate, {}, event);
        }}
        className="focus-ring rounded-sm p-1"
      />
    </div>
  );
};

export type CalendarProps = DayPickerProps & {
  /**
   * Whether to show the time picker below the calendar.
   * Only works in single date selection mode.
   * When enabled, selected time will be preserved when changing dates.
   *
   * @default false
   */
  showTimePicker?: boolean;
  /**
   * Accessible name of the time picker.
   *
   * @default The `calendar.time` message, "Time"
   */
  timeLabel?: string;
};

// The day keeps the neutral intent of its button until it is selected.
const selectedDayIntents = {
  neutral: "",
  brand: "data-selected:intent-brand",
};

/**
 * A calendar component for date selection with an optional time picker.
 * Built on top of [react-day-picker](https://react-day-picker.js.org/).
 *
 * @example
 * ```tsx
 * // Basic usage with single date selection
 * <Calendar
 *   mode="single"
 *   selected={date}
 *   onSelect={setDate}
 * />
 * ```
 *
 * @example
 * ```tsx
 * // With time picker
 * <Calendar
 *   mode="single"
 *   selected={date}
 *   onSelect={setDate}
 *   showTimePicker
 * />
 * ```
 */
export const Calendar = (props: CalendarProps) => {
  const {
    className,
    classNames,
    showOutsideDays = true,
    showTimePicker,
    timeLabel,
    mode,
    ...restProps
  } = props;
  const t = useGroveTranslations();

  const intent = useSelectionIntent();

  const handleSelect = (
    newDate: Date | Date[] | DateRange | undefined,
    ...args: unknown[]
  ) => {
    if (
      mode === "single" &&
      showTimePicker &&
      props.selected &&
      isDate(newDate)
    ) {
      // Keep the same hour when selecting date
      const adjustedDate = set(newDate, {
        hours: props.selected.getHours(),
        minutes: props.selected.getMinutes(),
      });
      // @ts-expect-error ...args are coming from day-picker, we just forward it
      props.onSelect?.(adjustedDate, ...args);
    } else if (props.mode !== undefined) {
      // @ts-expect-error ...args are coming from day-picker, we just forward it
      props.onSelect?.(newDate, ...args);
    }
  };

  const navButton = cn(
    buttonVariance({ variant: "outline" }),
    "size-7 p-0 opacity-50 hover:opacity-100 z-4",
  );

  return (
    <>
      <DayPicker
        data-slot="calendar"
        showOutsideDays={showOutsideDays}
        className={cn("p-3", className)}
        startMonth={new Date(1900, 0)}
        endMonth={new Date(2100, 0)}
        captionLayout="dropdown"
        classNames={{
          months: "relative flex flex-col space-y-4",
          month: "space-y-4",
          dropdown: "focus-ring rounded-sm",
          month_caption: "flex items-center justify-center pt-1 relative",
          caption_label: "text-sm font-medium",
          dropdowns: "hide-all-hidden flex gap-2 text-sm items-center",
          nav: "space-x-1 flex items-center justify-between absolute top-0 left-0 w-full",
          button_previous: cn(navButton, "left-1"),
          button_next: cn(navButton, "right-1"),
          month_grid: "w-full space-y-1",
          weekdays: "flex",
          weekday: "text-foreground-muted w-9 font-normal text-xs",
          week: "flex w-full mt-2",
          range_end: "rounded-r-md rounded-l-none",
          range_start: "rounded-l-md rounded-r-none",
          range_middle: "rounded-none!",
          day: cn(
            buttonVariance({ variant: "ghost" }),
            "size-9 p-0 text-sm",
            "data-selected:bg-intent-solid data-selected:text-intent-on-solid data-selected:hover:bg-intent-solid-hover",
            selectedDayIntents[intent],
          ),
          day_button: cn(
            "focus-ring focus-visible:ring-intent-focus size-full rounded-md focus-visible:relative focus-visible:z-10",
            // Inside a DatePicker, the ring offset matches the popover instead of the page.
            "in-data-[slot=popover-content]:focus-visible:ring-offset-overlay",
          ),
          today:
            "relative after:absolute after:bottom-1 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-current",
          outside: "text-foreground-muted opacity-50",
          disabled: "text-foreground-muted opacity-50",
          hidden: "invisible",
          ...classNames,
        }}
        components={{
          Chevron: CalendarChevron,
        }}
        mode={mode}
        // @ts-expect-error handleSelect works with every mode
        onSelect={handleSelect}
        {...restProps}
      />
      {showTimePicker && props.mode === "single" && (
        <TimePicker
          onSelect={props.onSelect}
          selected={props.selected}
          label={timeLabel ?? t("calendar.time")}
        />
      )}
    </>
  );
};
