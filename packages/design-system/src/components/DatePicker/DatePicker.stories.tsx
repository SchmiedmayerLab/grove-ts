//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta } from "@storybook/react";
import { addDays } from "date-fns";
import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { z } from "zod";
import { Button } from "@/components/Button";
import { Field, useForm } from "@/forms";
import { DatePicker } from "./DatePicker";

const meta: Meta<typeof DatePicker> = {
  title: "Components/DatePicker",
  component: DatePicker,
};

export default meta;

export const Default = () => {
  const [date, setDate] = useState<Date | undefined>(() => new Date());
  return <DatePicker mode="single" selected={date} onSelect={setDate} />;
};

export const WithTimePicker = () => {
  const [date, setDate] = useState<Date | undefined>(() => new Date());
  return (
    <DatePicker
      mode="single"
      selected={date}
      onSelect={setDate}
      showTimePicker
    />
  );
};

/**
 * The trigger shows both ends of a selected range.
 */
export const Range = () => {
  const [range, setRange] = useState<DateRange | undefined>(() => ({
    from: new Date(),
    to: addDays(new Date(), 6),
  }));
  return <DatePicker mode="range" selected={range} onSelect={setRange} />;
};

/**
 * The trigger shows the date when one is selected and the number of dates otherwise.
 */
export const Multiple = () => {
  const [dates, setDates] = useState<Date[] | undefined>(() => [
    new Date(),
    addDays(new Date(), 2),
    addDays(new Date(), 5),
  ]);
  return <DatePicker mode="multiple" selected={dates} onSelect={setDates} />;
};

/**
 * `disabled` is a day matcher of the calendar.
 * Passing `true` disables every day and the trigger with them.
 */
export const Disabled = () => {
  const [date] = useState(() => new Date());
  return <DatePicker mode="single" selected={date} disabled />;
};

const formSchema = z.object({
  visit: z.date({ error: "Visit date is required" }),
});

/**
 * Inside `Field`, pass the field's `id`, `ref`, `onBlur`, and `aria-*` attributes to the picker.
 * The label and the selected date name it, and the error describes it.
 * Submit the empty form to see the invalid state.
 */
export const InField = () => {
  const form = useForm({ formSchema });
  return (
    <form
      className="flex w-72 flex-col"
      onSubmit={form.handleSubmit(() => undefined)}
    >
      <Field
        control={form.control}
        name="visit"
        label="Visit date"
        render={({ field }) => (
          <DatePicker
            mode="single"
            selected={field.value}
            onSelect={field.onChange}
            id={field.id}
            ref={field.ref}
            onBlur={field.onBlur}
            aria-labelledby={field["aria-labelledby"]}
            aria-describedby={field["aria-describedby"]}
            aria-invalid={field["aria-invalid"]}
            aria-errormessage={field["aria-errormessage"]}
          />
        )}
      />
      <Button type="submit">Save</Button>
    </form>
  );
};

/**
 * With `aria-invalid`, the trigger has a danger border and focus ring.
 */
export const Invalid = () => {
  const [date, setDate] = useState<Date | undefined>();
  return (
    <DatePicker
      aria-label="Visit date"
      aria-invalid
      mode="single"
      selected={date}
      onSelect={setDate}
    />
  );
};
