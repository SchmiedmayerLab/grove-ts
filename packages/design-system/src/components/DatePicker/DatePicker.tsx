//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { format, isDate } from "date-fns";
import { enUS } from "date-fns/locale/en-US";
import { Calendar as CalendarIcon } from "lucide-react";
import {
  type AriaAttributes,
  type FocusEventHandler,
  type ReactNode,
  type Ref,
  useId,
} from "react";
import {
  type GroveTranslator,
  useGroveTranslations,
} from "@/messages/messages";
import { cn } from "@/utils/className";
import { splitAriaAttributes } from "@/utils/react/splitAriaAttributes";
import { Button } from "../Button";
import { Calendar, type CalendarProps } from "../Calendar";
import { PopoverRoot, PopoverTrigger, PopoverContent } from "../Popover";

export type DatePickerProps = CalendarProps &
  AriaAttributes & {
    /**
     * Text shown in the trigger while no date is selected.
     *
     * @default The `datePicker.placeholder` message, "Pick a date"
     */
    placeholder?: ReactNode;
    /**
     * Called when the trigger loses focus, which includes opening the calendar.
     */
    onBlur?: FocusEventHandler<HTMLButtonElement>;
    /**
     * Ref of the trigger button.
     */
    ref?: Ref<HTMLButtonElement>;
  };

/**
 * Text of the trigger for the selected value of every selection mode.
 * Returns `null` when nothing is selected.
 */
const formatSelected = (props: CalendarProps, t: GroveTranslator) => {
  const formatDate = (date: Date, pattern: string) =>
    format(date, pattern, { locale: { ...enUS, ...props.locale } });

  if (props.mode === "single") {
    if (!isDate(props.selected)) return null;
    return formatDate(props.selected, props.showTimePicker ? "PPP - p" : "PPP");
  }
  if (props.mode === "range") {
    const { from, to } = props.selected ?? {};
    if (!from) return null;
    return to
      ? `${formatDate(from, "PP")} – ${formatDate(to, "PP")}`
      : formatDate(from, "PP");
  }
  if (props.mode === "multiple") {
    const dates = props.selected ?? [];
    const [firstDate] = dates;
    if (!firstDate) return null;
    return dates.length === 1
      ? formatDate(firstDate, "PPP")
      : t("datePicker.dates", { count: dates.length });
  }
  return null;
};

/**
 * The date whose month the calendar opens on: the selected date, the start of the range, or the first of multiple dates.
 */
const firstSelectedDate = (props: CalendarProps) => {
  if (props.mode === "single") {
    return isDate(props.selected) ? props.selected : undefined;
  }
  if (props.mode === "range") return props.selected?.from;
  if (props.mode === "multiple") return props.selected?.[0];
  return undefined;
};

/**
 * Moves the focus to the selected day or today instead of the previous month button.
 * `autoFocus` of the calendar does it too early inside a dialog, whose focus trap takes the focus back until the popover is open.
 */
const focusDay = (event: Event) => {
  const { currentTarget } = event;
  if (!(currentTarget instanceof HTMLElement)) return;
  const day = currentTarget.querySelector<HTMLElement>(
    '[role="gridcell"] > button[tabindex="0"]',
  );
  if (!day) return;
  event.preventDefault();
  day.focus();
};

/**
 * {@link Calendar} component displayed within a popover triggered by input-like button.
 *
 * The trigger shows the selection of every mode:
 * a date for `single`, "from – to" for `range`, and the date or the number of dates for `multiple`.
 *
 * Properties are split between the two parts.
 * `id`, `className`, `ref`, `onBlur`, and every `aria-*` attribute go to the trigger,
 * so the picker can be labelled, described, and marked as invalid like an input.
 * The remaining properties go to the {@link Calendar}.
 * `disabled` goes to the calendar as a day matcher, and `disabled={true}` also disables the trigger.
 *
 * The calendar opens on the month of the selected date and moves focus to that day,
 * or to today when nothing is selected, so the arrow keys and Enter pick a date right away.
 * `defaultMonth` or `month` choose another month,
 * and `autoFocus={false}` leaves focus on the first control of the calendar.
 *
 * A `label` element names the trigger through `id`, but then the selected date is not part of its name.
 * Pass `aria-labelledby` instead or as well, and the trigger is named by the label followed by the selected date.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <DatePicker mode="single" selected={date} onSelect={setDate} />
 * ```
 *
 * @example
 * ```tsx
 * // Range with a custom placeholder
 * <DatePicker
 *   mode="range"
 *   selected={range}
 *   onSelect={setRange}
 *   placeholder="Pick the study period"
 * />
 * ```
 *
 * @example
 * ```tsx
 * // Inside Field
 * <Field
 *   control={form.control}
 *   name="visit"
 *   label="Visit date"
 *   render={({ field }) => (
 *     <DatePicker
 *       mode="single"
 *       selected={field.value}
 *       onSelect={field.onChange}
 *       id={field.id}
 *       ref={field.ref}
 *       onBlur={field.onBlur}
 *       aria-labelledby={field["aria-labelledby"]}
 *       aria-describedby={field["aria-describedby"]}
 *       aria-invalid={field["aria-invalid"]}
 *       aria-errormessage={field["aria-errormessage"]}
 *     />
 *   )}
 * />
 * ```
 */
export const DatePicker = ({
  id,
  className,
  placeholder,
  onBlur,
  ref,
  ...props
}: DatePickerProps) => {
  const t = useGroveTranslations();
  const valueId = useId();
  const [ariaAttributes, calendarProps] = splitAriaAttributes(props);
  const labelledBy = ariaAttributes["aria-labelledby"];
  const displayValue = formatSelected(calendarProps, t);
  const defaultMonth =
    calendarProps.defaultMonth ?? firstSelectedDate(calendarProps);

  return (
    <PopoverRoot>
      <PopoverTrigger asChild>
        <Button
          data-slot="date-picker"
          variant="outline"
          className={cn(
            "invalid-state border-neutral-border bg-raised w-full justify-start text-left text-sm",
            !displayValue && "text-foreground-muted",
            className,
          )}
          {...ariaAttributes}
          // The trigger's own text follows the label, so the name includes the selected date.
          aria-labelledby={labelledBy ? `${labelledBy} ${valueId}` : undefined}
          id={id}
          ref={ref}
          onBlur={onBlur}
          disabled={calendarProps.disabled === true}
        >
          <CalendarIcon className="size-4" />
          <span id={valueId}>
            {displayValue ?? placeholder ?? t("datePicker.placeholder")}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto p-0"
        onOpenAutoFocus={
          calendarProps.autoFocus === false ? undefined : focusDay
        }
      >
        <Calendar {...calendarProps} {...(defaultMonth && { defaultMonth })} />
      </PopoverContent>
    </PopoverRoot>
  );
};
