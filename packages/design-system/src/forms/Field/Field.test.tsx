//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { z } from "zod";
import { CheckboxGroup } from "@/components/CheckboxGroup";
import { RadioGroup } from "@/components/RadioGroup";
import { Field, type FieldProps } from ".";
import { useForm } from "../useForm";

const Component = (props: Partial<FieldProps<{ name: string }, "name">>) => {
  const form = useForm({
    formSchema: z.object({ name: z.string().min(10, "Name is too short") }),
  });

  return (
    <>
      <Field
        control={form.control}
        name="name"
        render={({ field }) => <input type="text" {...field} />}
        {...props}
      />
      <button
        type="button"
        onClick={form.handleSubmit(() => {
          // just to trigger validation
        })}
      >
        Submit
      </button>
    </>
  );
};

describe("Field", () => {
  it("renders accessible label", () => {
    render(<Component label="Label" />);

    const input = screen.getByLabelText("Label");
    expect(input.tagName).toBe("INPUT");
  });

  it("renders accessible error", async () => {
    const user = userEvent.setup();
    render(<Component />);

    const input = screen.getByRole("textbox");
    const submitButton = screen.getByRole("button");
    await user.type(input, "short");
    await user.click(submitButton);

    expect(input).toHaveAccessibleErrorMessage("Name is too short");

    await user.type(input, "nottooshort");

    expect(input).not.toHaveAccessibleErrorMessage("Name is too short");
  });

  it("renders custom error message", () => {
    render(<Component error={{ message: "Custom error" }} />);

    const input = screen.getByRole("textbox");
    expect(input).toHaveAccessibleErrorMessage("Custom error");
  });

  it("renders accessible tooltip", async () => {
    const user = userEvent.setup();
    render(<Component tooltip="Tooltip content" />);

    const tooltipTrigger = screen.getByLabelText(
      "More information about the name field",
    );

    expect(tooltipTrigger).not.toHaveAccessibleDescription("Tooltip content");
    await user.hover(tooltipTrigger);
    expect(tooltipTrigger).toHaveAccessibleDescription("Tooltip content");
  });

  it("describes the control with the description", () => {
    render(<Component label="Name" description="Use your full name" />);

    expect(screen.getByText("Use your full name")).toHaveAttribute(
      "data-slot",
      "field-description",
    );
    expect(
      screen.getByRole("textbox", { name: "Name" }),
    ).toHaveAccessibleDescription("Use your full name");
  });

  it("describes the control with the description and the error after a failed submit", async () => {
    const user = userEvent.setup();
    render(<Component label="Name" description="Use your full name" />);

    const input = screen.getByRole("textbox", { name: "Name" });
    await user.type(input, "short");
    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(input).toHaveAccessibleDescription(
      "Use your full name Name is too short",
    );
    expect(input).toHaveAccessibleErrorMessage("Name is too short");
  });

  it("has no description without a description or an error", () => {
    render(<Component label="Name" />);

    expect(screen.getByRole("textbox", { name: "Name" })).not.toHaveAttribute(
      "aria-describedby",
    );
  });

  it("announces the error when it appears", async () => {
    const user = userEvent.setup();
    render(<Component label="Name" />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    await user.type(screen.getByRole("textbox", { name: "Name" }), "short");
    await user.click(screen.getByRole("button", { name: "Submit" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Name is too short");
  });

  it("names a radio group with the label", () => {
    const Form = () => {
      const form = useForm({
        formSchema: z.object({ color: z.enum(["red", "blue"]) }),
      });
      return (
        <Field
          control={form.control}
          name="color"
          label="Favorite color"
          render={({ field }) => (
            <RadioGroup
              {...field}
              options={[
                { label: "Red", value: "red" },
                { label: "Blue", value: "blue" },
              ]}
            />
          )}
        />
      );
    };
    render(<Form />);

    expect(
      screen.getByRole("radiogroup", { name: "Favorite color" }),
    ).toBeInTheDocument();
  });

  it("names a checkbox group with the label", () => {
    const Form = () => {
      const form = useForm({
        formSchema: z.object({ fruits: z.array(z.string()) }),
        defaultValues: { fruits: [] },
      });
      return (
        <Field
          control={form.control}
          name="fruits"
          label="Fruits"
          render={({ field }) => (
            <CheckboxGroup
              {...field}
              options={[
                { label: "Apple", value: "apple" },
                { label: "Banana", value: "banana" },
              ]}
            />
          )}
        />
      );
    };
    render(<Form />);

    expect(screen.getByRole("group", { name: "Fruits" })).toBeInTheDocument();
  });

  it("uses the id property instead of the field name", () => {
    render(
      <>
        <Component label="Patient name" id="patient-name" />
        <Component label="Clinician name" id="clinician-name" />
      </>,
    );

    expect(screen.getByLabelText("Patient name")).toHaveAttribute(
      "id",
      "patient-name",
    );
    expect(screen.getByLabelText("Clinician name")).toHaveAttribute(
      "id",
      "clinician-name",
    );
  });

  it("uses the field name as the id by default", () => {
    render(<Component label="Name" />);

    expect(screen.getByLabelText("Name")).toHaveAttribute("id", "name");
  });
});
