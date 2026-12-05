//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { type ComponentProps, useState } from "react";
import { vitest } from "vitest";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from ".";

const getItem = (value: string) => {
  const item = screen.queryAllByText(value).at(1);
  if (!item) throw new Error(`Expected the ${value} option to exist`);
  return item;
};

describe("Select", () => {
  it("forwards id from Select to SelectTrigger", () => {
    render(
      <Select id="test-id">
        <SelectTrigger>
          <SelectValue placeholder="Organizations" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Lorem">Lorem</SelectItem>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveAttribute("id", "test-id");
  });

  it("allows SelectTrigger id prop to override Select id", () => {
    render(
      <Select id="select-id">
        <SelectTrigger id="trigger-id">
          <SelectValue placeholder="Organizations" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Lorem">Lorem</SelectItem>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger).toHaveAttribute("id", "trigger-id");
  });

  it("renders accessible select", async () => {
    render(
      <Select>
        <SelectTrigger aria-label="Trigger">
          <SelectValue placeholder="Organizations" />
        </SelectTrigger>
        <SelectContent>
          {["Lorem", "Ipsum", "Sir", "Dolor", "Amet"].map((organization) => (
            <SelectItem value={organization} key={organization}>
              {organization}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>,
    );

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    const trigger = screen.getByRole("combobox", { name: "Trigger" });
    const pointerState = await userEvent.pointer({ target: trigger });
    await userEvent.click(trigger, {
      pointerState,
    });

    expect(screen.getByRole("listbox")).toBeInTheDocument();
    const sirOption = getItem("Sir");
    expect(sirOption).toBeInTheDocument();
    await userEvent.click(sirOption);

    // just in the hidden select
    expect(screen.queryAllByText("Ipsum")).toHaveLength(1);
    // both hidden select and trigger value
    expect(screen.queryAllByText("Sir")).toHaveLength(2);
  });

  it("renders groups and separators", async () => {
    render(
      <Select>
        <SelectTrigger aria-label="Trigger">
          <SelectValue placeholder="Pick one" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup heading="Fruits">
            <SelectItem value="apple">Apple</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup heading="Vegetables">
            <SelectItem value="carrot">Carrot</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox");
    await userEvent.click(trigger);

    const listbox = screen.getByRole("listbox");
    expect(
      within(listbox).getAllByText("Fruits").length,
    ).toBeGreaterThanOrEqual(1);
    expect(
      within(listbox).getAllByText("Vegetables").length,
    ).toBeGreaterThanOrEqual(1);
    expect(within(listbox).getByRole("separator")).toBeInTheDocument();
  });

  it("supports search", async () => {
    render(
      <Select search>
        <SelectTrigger aria-label="Trigger">
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox");
    await userEvent.click(trigger);

    const searchInput = screen.getByPlaceholderText("Search...");
    await userEvent.type(searchInput, "Apple");

    const listbox = screen.getByRole("listbox");
    expect(within(listbox).getByText("Apple")).toBeInTheDocument();
    expect(within(listbox).queryByText("Banana")).not.toBeInTheDocument();
  });

  it("supports custom search config", async () => {
    render(
      <Select
        search={{ placeholder: "Type here...", emptyMessage: "Nothing found" }}
      >
        <SelectTrigger aria-label="Trigger">
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox");
    await userEvent.click(trigger);

    const searchInput = screen.getByPlaceholderText("Type here...");
    await userEvent.type(searchInput, "xyz");

    expect(screen.getByText("Nothing found")).toBeInTheDocument();
  });

  it("supports create option", async () => {
    const onCreateOption = vitest.fn();
    render(
      <Select search create={{ onCreateOption }}>
        <SelectTrigger aria-label="Trigger">
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox");
    await userEvent.click(trigger);

    const searchInput = screen.getByPlaceholderText("Search...");
    await userEvent.type(searchInput, "Mango");

    const createOption = screen.getByText('Create "Mango"');
    expect(createOption).toBeInTheDocument();
    await userEvent.click(createOption);
    expect(onCreateOption).toHaveBeenCalled();
  });

  it("uses formatValue for unknown values", () => {
    render(
      <Select value="custom-123" formatValue={(v) => `ID: ${v}`}>
        <SelectTrigger aria-label="Trigger">
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>,
    );

    expect(screen.getByText("ID: custom-123")).toBeInTheDocument();
  });

  it("supports disabled state", () => {
    render(
      <Select disabled>
        <SelectTrigger aria-label="Trigger">
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger).toBeDisabled();
  });

  it("fires onValueChange callback", async () => {
    const onValueChange = vitest.fn();
    render(
      <Select onValueChange={onValueChange}>
        <SelectTrigger aria-label="Trigger">
          <SelectValue placeholder="Select..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox");
    await userEvent.click(trigger);

    const appleOption = getItem("Apple");
    await userEvent.click(appleOption);

    expect(onValueChange).toHaveBeenCalledWith("apple");
  });

  describe("controlled value", () => {
    const fruits = [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ];

    interface ControlledFruitSelectProps {
      initialValue?: string | null;
      resetTo?: string | null;
      isReadOnly?: boolean;
      create?: boolean;
    }

    /**
     * Select controlled by a parent, which can reset the value like a form.
     */
    const ControlledFruitSelect = ({
      initialValue,
      resetTo,
      isReadOnly = false,
      create = false,
    }: ControlledFruitSelectProps) => {
      const [value, setValue] = useState(initialValue);
      return (
        <>
          <Select
            value={value}
            onValueChange={isReadOnly ? undefined : setValue}
            search={create}
            create={create}
          >
            <SelectTrigger aria-label="Fruit">
              <SelectValue placeholder="Pick a fruit" />
            </SelectTrigger>
            <SelectContent>
              {fruits.map((fruit) => (
                <SelectItem key={fruit.value} value={fruit.value}>
                  {fruit.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <button type="button" onClick={() => setValue(resetTo)}>
            Reset
          </button>
          <output>{String(value)}</output>
        </>
      );
    };

    const getTrigger = () => screen.getByRole("combobox", { name: "Fruit" });

    const pick = async (
      user: ReturnType<typeof userEvent.setup>,
      name: string,
    ) => {
      await user.click(getTrigger());
      await user.click(screen.getByRole("option", { name }));
    };

    it.each([
      ["undefined", undefined],
      ["null", null],
    ])(
      "shows the placeholder after the parent resets the value to %s",
      async (_, resetTo) => {
        const user = userEvent.setup();
        render(<ControlledFruitSelect resetTo={resetTo} />);

        await pick(user, "Banana");
        expect(getTrigger()).toHaveTextContent("Banana");

        await user.click(screen.getByRole("button", { name: "Reset" }));
        expect(getTrigger()).toHaveTextContent("Pick a fruit");

        await pick(user, "Apple");
        expect(getTrigger()).toHaveTextContent("Apple");
        expect(screen.getByRole("status")).toHaveTextContent("apple");
      },
    );

    it("follows a value that the parent changes", async () => {
      const user = userEvent.setup();
      render(<ControlledFruitSelect initialValue="apple" resetTo="banana" />);

      expect(getTrigger()).toHaveTextContent("Apple");
      await user.click(screen.getByRole("button", { name: "Reset" }));

      expect(getTrigger()).toHaveTextContent("Banana");
    });

    it("keeps the value of a parent that ignores changes", async () => {
      const user = userEvent.setup();
      render(<ControlledFruitSelect initialValue="apple" isReadOnly />);

      await pick(user, "Banana");

      expect(getTrigger()).toHaveTextContent("Apple");
    });

    it("keeps its own value without a value from the parent", async () => {
      const user = userEvent.setup();
      render(
        <Select defaultValue="apple">
          <SelectTrigger aria-label="Fruit">
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent>
            {fruits.map((fruit) => (
              <SelectItem key={fruit.value} value={fruit.value}>
                {fruit.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>,
      );

      expect(getTrigger()).toHaveTextContent("Apple");
      await pick(user, "Banana");

      expect(getTrigger()).toHaveTextContent("Banana");
    });

    it("creates options and clears a created value on reset", async () => {
      const user = userEvent.setup();
      render(<ControlledFruitSelect create />);

      await user.click(getTrigger());
      await user.type(screen.getByPlaceholderText("Search..."), "Mango");
      await user.click(screen.getByRole("option", { name: 'Create "Mango"' }));
      expect(getTrigger()).toHaveTextContent("Mango");
      expect(screen.getByRole("status")).toHaveTextContent("Mango");

      await user.click(screen.getByRole("button", { name: "Reset" }));
      expect(getTrigger()).toHaveTextContent("Pick a fruit");

      await user.click(getTrigger());
      expect(
        screen.queryByRole("option", { name: "Mango" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("keyboard and assistive technology", () => {
    const FruitSelect = (props: Partial<ComponentProps<typeof Select>>) => (
      <Select {...props}>
        <SelectTrigger aria-label="Fruit">
          <SelectValue placeholder="Pick a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="cherry">Cherry</SelectItem>
        </SelectContent>
      </Select>
    );

    const getTrigger = () => {
      // While the list is open with search, the search input is a combobox named after the trigger too.
      const [trigger] = screen.getAllByRole("combobox", { name: "Fruit" });
      if (!trigger) throw new Error("Expected the trigger to exist");
      return trigger;
    };

    const openWithKeyboard = async (
      user: ReturnType<typeof userEvent.setup>,
    ) => {
      await user.tab();
      expect(getTrigger()).toHaveFocus();
      await user.keyboard("{Enter}");
    };

    it("focuses the list, named after the trigger, when opened without search", async () => {
      const user = userEvent.setup();
      render(<FruitSelect />);

      await openWithKeyboard(user);

      const listbox = screen.getByRole("listbox", { name: "Fruit" });
      expect(listbox).toHaveFocus();
      expect(
        within(screen.getByRole("dialog")).queryByRole("button"),
      ).not.toBeInTheDocument();
    });

    it("names the list after the label of the trigger", async () => {
      const user = userEvent.setup();
      render(
        <>
          <label htmlFor="fruit">Favorite fruit</label>
          <Select id="fruit">
            <SelectTrigger>
              <SelectValue placeholder="Pick a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
            </SelectContent>
          </Select>
        </>,
      );

      await user.click(
        screen.getByRole("combobox", { name: "Favorite fruit" }),
      );

      expect(
        screen.getByRole("listbox", { name: "Favorite fruit" }),
      ).toHaveFocus();
    });

    it("names the list after the elements that label the trigger", async () => {
      const user = userEvent.setup();
      render(
        <>
          <span id="fruit-label">Fruit of the week</span>
          <Select>
            <SelectTrigger aria-labelledby="fruit-label" aria-label="Fruit">
              <SelectValue placeholder="Pick a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
            </SelectContent>
          </Select>
        </>,
      );

      await user.click(screen.getByRole("combobox"));

      expect(
        screen.getByRole("listbox", { name: "Fruit of the week" }),
      ).toHaveFocus();
    });

    it("references a trigger without a label and forwards its ref", async () => {
      const user = userEvent.setup();
      const ref = vitest.fn();
      render(
        <Select>
          <SelectTrigger ref={ref}>
            <SelectValue placeholder="Pick a fruit" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apple">Apple</SelectItem>
          </SelectContent>
        </Select>,
      );

      const trigger = screen.getByRole("combobox");
      expect(ref).toHaveBeenCalledWith(trigger);
      await user.click(trigger);

      expect(screen.getByRole("listbox")).toHaveAttribute(
        "aria-labelledby",
        trigger.id,
      );
    });

    it("opens on the selected option and marks it as checked", async () => {
      const user = userEvent.setup();
      render(<FruitSelect defaultValue="banana" />);

      await openWithKeyboard(user);

      const listbox = screen.getByRole("listbox", { name: "Fruit" });
      const banana = screen.getByRole("option", { name: "Banana" });
      expect(listbox).toHaveAttribute("aria-activedescendant", banana.id);
      expect(banana).toHaveAttribute("aria-selected", "true");
      expect(
        screen
          .getAllByRole("option", { checked: true })
          .map((option) => option.textContent),
      ).toEqual(["Banana"]);
      expect(screen.getByRole("option", { name: "Apple" })).toHaveAttribute(
        "aria-checked",
        "false",
      );
    });

    it("moves the active option with the arrow keys and selects it with Enter", async () => {
      const user = userEvent.setup();
      const onValueChange = vitest.fn();
      render(
        <FruitSelect defaultValue="banana" onValueChange={onValueChange} />,
      );

      await openWithKeyboard(user);
      const listbox = screen.getByRole("listbox", { name: "Fruit" });
      await user.keyboard("{ArrowDown}");
      expect(listbox).toHaveAttribute(
        "aria-activedescendant",
        screen.getByRole("option", { name: "Cherry" }).id,
      );
      await user.keyboard("{ArrowUp}{ArrowUp}");
      expect(listbox).toHaveAttribute(
        "aria-activedescendant",
        screen.getByRole("option", { name: "Apple" }).id,
      );
      await user.keyboard("{Enter}");

      expect(onValueChange).toHaveBeenCalledWith("apple");
      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
      expect(getTrigger()).toHaveFocus();
      expect(getTrigger()).toHaveTextContent("Apple");
    });

    it("closes with Escape and returns focus to the trigger", async () => {
      const user = userEvent.setup();
      render(<FruitSelect />);

      await openWithKeyboard(user);
      await user.keyboard("{Escape}");

      expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
      expect(getTrigger()).toHaveFocus();
    });

    it("keeps the focus in the list when Tab is pressed", async () => {
      const user = userEvent.setup();
      render(<FruitSelect />);

      await openWithKeyboard(user);
      await user.tab();

      expect(screen.getByRole("listbox", { name: "Fruit" })).toHaveFocus();
    });

    it("follows the highlighted option when the search moves it", async () => {
      const user = userEvent.setup();
      render(<FruitSelect search defaultValue="banana" />);

      await openWithKeyboard(user);
      // Matches Apple and Banana, and highlights the first one.
      await user.keyboard("a");

      const highlighted = screen.getByRole("option", { selected: true });
      expect(highlighted).not.toHaveTextContent("Banana");
      expect(screen.getByPlaceholderText("Search...")).toHaveAttribute(
        "aria-activedescendant",
        highlighted.id,
      );
    });

    it("has no active option when the search hides the one it opened on", async () => {
      const user = userEvent.setup();
      render(<FruitSelect search defaultValue="cherry" />);

      await openWithKeyboard(user);
      await user.keyboard("zzz");

      expect(screen.queryByRole("option")).not.toBeInTheDocument();
      expect(screen.getByPlaceholderText("Search...")).not.toHaveAttribute(
        "aria-activedescendant",
      );
    });

    it("names the search input after the trigger and opens on the selected option", async () => {
      const user = userEvent.setup();
      render(<FruitSelect search defaultValue="cherry" />);

      await openWithKeyboard(user);

      const input = screen.getByPlaceholderText("Search...");
      expect(input).toHaveFocus();
      expect(input).toHaveAccessibleName("Fruit");
      expect(input).toHaveAttribute(
        "aria-activedescendant",
        screen.getByRole("option", { name: "Cherry" }).id,
      );
    });
  });

  it("passes the aria attributes that Field sets to the trigger", () => {
    render(
      <Select aria-invalid aria-describedby="fruit-error">
        <SelectTrigger aria-label="Fruit">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
        </SelectContent>
      </Select>,
    );

    const trigger = screen.getByRole("combobox", { name: "Fruit" });
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveAttribute("aria-describedby", "fruit-error");
  });
});
