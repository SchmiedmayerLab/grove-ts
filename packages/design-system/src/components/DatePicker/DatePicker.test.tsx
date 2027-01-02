//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { format } from "date-fns";
import { pl } from "react-day-picker/locale";
import { vitest } from "vitest";
import { z } from "zod";
import { Dialog, DialogContent, DialogTitle } from "@/components/Dialog";
import { Field, useForm } from "@/forms";
import { DatePicker } from ".";

const january5 = new Date(2026, 0, 5);
const january9 = new Date(2026, 0, 9);
const january12 = new Date(2026, 0, 12);

const formSchema = z.object({
  visit: z.date({ error: "Visit date is required" }),
});

const VisitForm = () => {
  const form = useForm({ formSchema });
  return (
    <form onSubmit={form.handleSubmit(() => undefined)}>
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
      <button type="submit">Save</button>
    </form>
  );
};

describe("DatePicker", () => {
  it("renders date picker", () => {
    const onSelect = vitest.fn();
    render(
      <DatePicker mode="single" selected={undefined} onSelect={onSelect} />,
    );

    const queryGoToPrevMonth = () =>
      screen.queryByRole("button", {
        name: "Go to the Previous Month",
      });

    expect(queryGoToPrevMonth()).not.toBeInTheDocument();

    const trigger = screen.getByRole("button", { name: "Pick a date" });
    fireEvent.click(trigger);

    expect(queryGoToPrevMonth()).toBeInTheDocument();
  });

  it("formats the selected date in the provided locale", () => {
    render(
      <DatePicker mode="single" selected={new Date(2025, 0, 15)} locale={pl} />,
    );

    expect(
      screen.getByRole("button", { name: "15 stycznia 2025" }),
    ).toBeInTheDocument();
  });

  describe("trigger text", () => {
    it("shows the selected date", () => {
      render(<DatePicker mode="single" selected={january5} />);

      expect(
        screen.getByRole("button", { name: "January 5th, 2026" }),
      ).toBeInTheDocument();
    });

    it("shows the selected date and time with the time picker", () => {
      render(
        <DatePicker
          mode="single"
          selected={new Date(2026, 0, 5, 14, 30)}
          showTimePicker
        />,
      );

      expect(
        screen.getByRole("button", { name: "January 5th, 2026 - 2:30 PM" }),
      ).toBeInTheDocument();
    });

    it("shows both ends of a selected range", () => {
      render(
        <DatePicker mode="range" selected={{ from: january5, to: january9 }} />,
      );

      expect(
        screen.getByRole("button", { name: "Jan 5, 2026 – Jan 9, 2026" }),
      ).toBeInTheDocument();
    });

    it("shows the start of a range that has no end yet", () => {
      render(
        <DatePicker
          mode="range"
          selected={{ from: january5, to: undefined }}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Jan 5, 2026" }),
      ).toBeInTheDocument();
    });

    it("shows the date when one of multiple dates is selected", () => {
      render(<DatePicker mode="multiple" selected={[january5]} />);

      expect(
        screen.getByRole("button", { name: "January 5th, 2026" }),
      ).toBeInTheDocument();
    });

    it("shows the number of dates when several are selected", () => {
      render(
        <DatePicker
          mode="multiple"
          selected={[january5, january9, january12]}
        />,
      );

      expect(
        screen.getByRole("button", { name: "3 dates" }),
      ).toBeInTheDocument();
    });

    it("formats a range in the provided locale", () => {
      render(
        <DatePicker
          mode="range"
          selected={{ from: january5, to: january9 }}
          locale={pl}
        />,
      );

      expect(
        screen.getByRole("button", { name: "5 sty 2026 – 9 sty 2026" }),
      ).toBeInTheDocument();
    });

    it.each([
      ["a range", <DatePicker key="range" mode="range" selected={undefined} />],
      [
        "multiple dates",
        <DatePicker key="multiple" mode="multiple" selected={[]} />,
      ],
      ["no mode", <DatePicker key="none" />],
    ])("shows the placeholder while %s is not selected", (_name, picker) => {
      render(picker);

      expect(
        screen.getByRole("button", { name: "Pick a date" }),
      ).toBeInTheDocument();
    });

    it("shows a custom placeholder", () => {
      render(
        <DatePicker
          mode="single"
          selected={undefined}
          placeholder="Pick the visit date"
        />,
      );

      expect(
        screen.getByRole("button", { name: "Pick the visit date" }),
      ).toBeInTheDocument();
    });
  });

  describe("trigger properties", () => {
    it("is named by a label that points to its id", () => {
      render(
        <>
          <label htmlFor="visit">Visit date</label>
          <DatePicker mode="single" selected={january5} id="visit" />
        </>,
      );

      const trigger = screen.getByLabelText("Visit date");
      expect(trigger).toHaveAttribute("data-slot", "date-picker");
      expect(trigger.tagName).toBe("BUTTON");
    });

    it("includes the selected date in a name given with aria-labelledby", () => {
      render(
        <>
          <span id="visit-label">Visit date</span>
          <DatePicker
            mode="single"
            selected={january5}
            aria-labelledby="visit-label"
          />
        </>,
      );

      expect(
        screen.getByRole("button", { name: "Visit date January 5th, 2026" }),
      ).toBeInTheDocument();
    });

    it("receives the aria attributes and the class name", () => {
      render(
        <>
          <DatePicker
            mode="single"
            selected={january5}
            className="w-60"
            aria-invalid
            aria-errormessage="visit-error"
            aria-describedby="visit-description"
          />
          <p id="visit-description">Pick a weekday</p>
          <p id="visit-error">Visit date is required</p>
        </>,
      );

      const trigger = screen.getByRole("button");
      expect(trigger).toHaveClass("w-60");
      expect(trigger).toBeInvalid();
      expect(trigger).toHaveAccessibleDescription("Pick a weekday");
      expect(trigger).toHaveAccessibleErrorMessage("Visit date is required");
    });

    it("keeps the trigger properties away from the calendar", async () => {
      const user = userEvent.setup();
      render(
        <DatePicker
          mode="single"
          selected={january5}
          id="visit"
          className="w-60"
          aria-label="Visit date"
          aria-invalid
          data-testid="calendar"
        />,
      );

      const trigger = screen.getByRole("button", { name: "Visit date" });
      expect(trigger).toHaveAttribute("id", "visit");
      expect(trigger).not.toHaveAttribute("data-testid");
      await user.click(trigger);

      const calendar = screen.getByTestId("calendar");
      expect(calendar).toHaveAttribute("data-slot", "calendar");
      expect(calendar).not.toHaveClass("w-60");
      expect(calendar).not.toHaveAttribute("id");
      expect(calendar).not.toHaveAttribute("aria-label");
      expect(calendar).not.toHaveAttribute("aria-invalid");
    });

    it("calls onBlur when focus leaves the trigger", async () => {
      const user = userEvent.setup();
      const onBlur = vitest.fn();
      render(
        <>
          <DatePicker mode="single" selected={january5} onBlur={onBlur} />
          <button type="button">Save</button>
        </>,
      );

      await user.tab();
      expect(
        screen.getByRole("button", { name: "January 5th, 2026" }),
      ).toHaveFocus();
      expect(onBlur).not.toHaveBeenCalled();

      await user.tab();
      expect(screen.getByRole("button", { name: "Save" })).toHaveFocus();
      expect(onBlur).toHaveBeenCalledOnce();
    });

    it("is disabled when every day is disabled", async () => {
      const user = userEvent.setup();
      render(<DatePicker mode="single" selected={january5} disabled />);

      const trigger = screen.getByRole("button", {
        name: "January 5th, 2026",
      });
      expect(trigger).toBeDisabled();

      await user.click(trigger);
      expect(screen.queryByRole("grid")).not.toBeInTheDocument();
    });

    it("stays enabled when only some days are disabled", () => {
      render(
        <DatePicker
          mode="single"
          selected={january5}
          disabled={{ before: january5 }}
        />,
      );

      expect(screen.getByRole("button")).toBeEnabled();
    });
  });

  describe("calendar properties", () => {
    it("passes the day picker properties to the calendar", async () => {
      const user = userEvent.setup();
      render(
        <DatePicker
          mode="single"
          selected={undefined}
          defaultMonth={january5}
          disabled={{ before: january5 }}
          hidden={{ after: january9 }}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Pick a date" }));

      expect(screen.getByRole("grid", { name: "January 2026" })).toBeVisible();
      expect(
        screen.getByRole("button", { name: /January 2nd, 2026/ }),
      ).toBeDisabled();
      expect(
        screen.getByRole("button", { name: /January 6th, 2026/ }),
      ).toBeEnabled();
      expect(
        screen.queryByRole("button", { name: /January 12th, 2026/ }),
      ).not.toBeInTheDocument();
    });

    it.each([
      [
        "the selected date",
        <DatePicker key="single" mode="single" selected={january5} />,
      ],
      [
        "the start of the selected range",
        <DatePicker
          key="range"
          mode="range"
          selected={{ from: january5, to: january9 }}
        />,
      ],
      [
        "the first of multiple selected dates",
        <DatePicker
          key="multiple"
          mode="multiple"
          selected={[january5, new Date(2026, 2, 3)]}
        />,
      ],
    ])("opens the calendar on the month of %s", async (_name, picker) => {
      const user = userEvent.setup();
      render(picker);

      await user.click(screen.getByRole("button"));

      expect(screen.getByRole("grid", { name: "January 2026" })).toBeVisible();
    });

    it("opens the calendar on defaultMonth when it is set", async () => {
      const user = userEvent.setup();
      render(
        <DatePicker
          mode="single"
          selected={january5}
          defaultMonth={new Date(2026, 2, 1)}
        />,
      );

      await user.click(screen.getByRole("button"));

      expect(screen.getByRole("grid", { name: "March 2026" })).toBeVisible();
    });

    it("calls onSelect with the picked date", async () => {
      const user = userEvent.setup();
      const onSelect = vitest.fn();
      render(
        <DatePicker
          mode="single"
          selected={undefined}
          onSelect={onSelect}
          defaultMonth={january5}
        />,
      );

      await user.click(screen.getByRole("button", { name: "Pick a date" }));
      await user.click(
        screen.getByRole("button", { name: /January 9th, 2026/ }),
      );

      expect(onSelect).toHaveBeenCalledOnce();
      expect(onSelect.mock.calls[0]?.[0]).toEqual(january9);
    });
  });

  describe("keyboard", () => {
    it("opens the calendar with Enter and returns focus to the trigger on Escape", async () => {
      const user = userEvent.setup();
      render(<DatePicker mode="single" selected={january5} />);

      await user.tab();
      const trigger = screen.getByRole("button", {
        name: "January 5th, 2026",
      });
      expect(trigger).toHaveFocus();
      expect(trigger).toHaveAttribute("aria-expanded", "false");

      await user.keyboard("{Enter}");
      expect(screen.getByRole("grid")).toBeInTheDocument();
      expect(trigger).toHaveAttribute("aria-expanded", "true");
      expect(
        screen.getByRole("button", { name: /January 5th, 2026, selected/ }),
      ).toHaveFocus();

      await user.keyboard("{Escape}");
      expect(screen.queryByRole("grid")).not.toBeInTheDocument();
      expect(trigger).toHaveFocus();
    });

    it("picks a date with the arrow keys and Enter", async () => {
      const user = userEvent.setup();
      const onSelect = vitest.fn();
      render(
        <DatePicker mode="single" selected={january5} onSelect={onSelect} />,
      );

      await user.tab();
      await user.keyboard("{Enter}");
      await user.keyboard("{ArrowRight}");
      expect(
        screen.getByRole("button", { name: /January 6th, 2026/ }),
      ).toHaveFocus();

      await user.keyboard("{ArrowDown}");
      expect(
        screen.getByRole("button", { name: /January 13th, 2026/ }),
      ).toHaveFocus();

      await user.keyboard("{Enter}");
      expect(onSelect).toHaveBeenCalledOnce();
      expect(onSelect.mock.calls[0]?.[0]).toEqual(new Date(2026, 0, 13));
    });

    it("moves focus to the selected day inside a dialog, whose focus trap is still active when the calendar opens", async () => {
      const user = userEvent.setup();
      render(
        <Dialog open>
          <DialogContent aria-describedby={undefined}>
            <DialogTitle>Edit visit</DialogTitle>
            <DatePicker mode="single" selected={january5} />
          </DialogContent>
        </Dialog>,
      );

      await user.click(screen.getByRole("button", { name: /January 5th/ }));

      expect(
        await screen.findByRole("button", {
          name: /January 5th, 2026, selected/,
        }),
      ).toHaveFocus();
    });

    it("moves focus to today when nothing is selected", async () => {
      const user = userEvent.setup();
      render(<DatePicker mode="single" selected={undefined} />);

      await user.tab();
      await user.keyboard("{Enter}");

      expect(screen.getByRole("button", { name: /^Today, / })).toHaveFocus();
    });

    it("moves focus to the start of a selected range", async () => {
      const user = userEvent.setup();
      render(
        <DatePicker mode="range" selected={{ from: january5, to: january9 }} />,
      );

      await user.tab();
      await user.keyboard("{Enter}");

      expect(
        screen.getByRole("button", { name: /January 5th, 2026, selected/ }),
      ).toHaveFocus();
    });

    it("leaves focus on the first control of the calendar without autoFocus", async () => {
      const user = userEvent.setup();
      render(
        <DatePicker mode="single" selected={january5} autoFocus={false} />,
      );

      await user.tab();
      await user.keyboard("{Enter}");

      expect(
        screen.getByRole("button", { name: "Go to the Previous Month" }),
      ).toHaveFocus();
    });
  });

  describe("inside Field", () => {
    it("is named by the field label followed by the selected date", async () => {
      const user = userEvent.setup();
      render(<VisitForm />);

      const trigger = screen.getByLabelText("Visit date");
      expect(trigger).toHaveAccessibleName("Visit date Pick a date");

      await user.click(trigger);
      await user.click(screen.getByRole("button", { name: /^Today, / }));

      expect(trigger).toHaveAccessibleName(
        `Visit date ${format(new Date(), "PPP")}`,
      );
    });

    it("is invalid, described by the error, and focused after a failed submit", async () => {
      const user = userEvent.setup();
      render(<VisitForm />);

      const trigger = screen.getByLabelText("Visit date");
      expect(trigger).toBeValid();

      await user.click(screen.getByRole("button", { name: "Save" }));

      expect(await screen.findByText("Visit date is required")).toBeVisible();
      expect(trigger).toBeInvalid();
      expect(trigger).toHaveAccessibleErrorMessage("Visit date is required");
      expect(trigger).toHaveAccessibleDescription("Visit date is required");
      expect(trigger).toHaveFocus();
    });

    it("stores the picked date in the form and clears the error", async () => {
      const user = userEvent.setup();
      render(<VisitForm />);

      await user.click(screen.getByRole("button", { name: "Save" }));
      const trigger = screen.getByLabelText("Visit date");
      expect(trigger).toBeInvalid();

      await user.click(trigger);
      await user.click(screen.getByRole("button", { name: /^Today, / }));
      await user.keyboard("{Escape}");

      expect(trigger).toBeValid();
      expect(trigger).not.toHaveTextContent("Pick a date");
      expect(trigger).toHaveFocus();
    });
  });
});
