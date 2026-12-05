//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { fireEvent, render, screen, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { useState, type ComponentProps } from "react";
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectSeparator,
  MultiSelectTrigger,
  MultiSelectValue,
} from ".";

describe("MultiSelect", () => {
  it("opens popover and toggles selection with badges", () => {
    render(
      <MultiSelect>
        <MultiSelectTrigger>
          <MultiSelectValue placeholder="Pick..." />
        </MultiSelectTrigger>
        <MultiSelectContent>
          <MultiSelectGroup>
            <MultiSelectItem value="a">Alpha</MultiSelectItem>
            <MultiSelectItem value="b">Beta</MultiSelectItem>
          </MultiSelectGroup>
        </MultiSelectContent>
      </MultiSelect>,
    );

    // Open the list (button combobox)
    const triggerButtons = screen
      .getAllByRole("combobox")
      .filter((el) => el.tagName.toLowerCase() === "button");
    expect(triggerButtons.length).toBeGreaterThan(0);

    const triggerEl = triggerButtons[0] as HTMLButtonElement;
    fireEvent.click(triggerEl);

    fireEvent.click(screen.getByRole("option", { name: "Alpha" }));

    // Badge appears inside trigger
    expect(within(triggerEl).getByText("Alpha")).toBeInTheDocument();

    // Select Beta
    fireEvent.click(screen.getByRole("option", { name: "Beta" }));
    expect(within(triggerEl).getByText("Beta")).toBeInTheDocument();
  });

  it("filters items when using the search input", () => {
    render(
      <MultiSelect>
        <MultiSelectTrigger>
          <MultiSelectValue placeholder="Pick..." />
        </MultiSelectTrigger>
        <MultiSelectContent>
          <MultiSelectGroup>
            <MultiSelectItem value="alpha">Alpha</MultiSelectItem>
            <MultiSelectItem value="bravo">Bravo</MultiSelectItem>
          </MultiSelectGroup>
        </MultiSelectContent>
      </MultiSelect>,
    );

    const triggerButtons = screen
      .getAllByRole("combobox")
      .filter((el) => el.tagName.toLowerCase() === "button");
    expect(triggerButtons.length).toBeGreaterThan(0);

    const triggerEl = triggerButtons[0] as HTMLButtonElement;
    fireEvent.click(triggerEl);

    const inputBoxes = screen
      .getAllByRole("combobox")
      .filter((el) => el.tagName.toLowerCase() === "input");
    expect(inputBoxes.length).toBeGreaterThan(0);

    const inputEl = inputBoxes[0] as HTMLInputElement;
    fireEvent.change(inputEl, { target: { value: "bra" } });

    expect(
      screen.queryByRole("option", { name: "Alpha" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Bravo" })).toBeInTheDocument();
  });

  it("removes a value when clicking a badge (clickToRemove)", () => {
    render(
      <MultiSelect>
        <MultiSelectTrigger>
          <MultiSelectValue placeholder="Pick..." />
        </MultiSelectTrigger>
        <MultiSelectContent>
          <MultiSelectItem value="alpha">Alpha</MultiSelectItem>
        </MultiSelectContent>
      </MultiSelect>,
    );

    const trigger = screen
      .getAllByRole("combobox")
      .find((el) => el.tagName.toLowerCase() === "button") as HTMLButtonElement;
    fireEvent.click(trigger);

    const option = screen.getByRole("option", { name: "Alpha" });
    fireEvent.click(option);
    const badge = within(trigger).getByText("Alpha");
    expect(badge).toBeInTheDocument();

    // Clicking badge should remove it
    fireEvent.click(badge);
    expect(within(trigger).queryByText("Alpha")).not.toBeInTheDocument();
  });

  it("renders without search input when search={false}", () => {
    render(
      <MultiSelect>
        <MultiSelectTrigger>
          <MultiSelectValue placeholder="Pick..." />
        </MultiSelectTrigger>
        <MultiSelectContent search={false}>
          <MultiSelectItem value="alpha">Alpha</MultiSelectItem>
        </MultiSelectContent>
      </MultiSelect>,
    );

    const trigger = screen
      .getAllByRole("combobox")
      .find((el) => el.tagName.toLowerCase() === "button") as HTMLButtonElement;
    fireEvent.click(trigger);

    // No input combobox should exist, only the trigger button combobox
    const comboRoles = screen.getAllByRole("combobox");
    const inputCombos = comboRoles.filter(
      (el) => el.tagName.toLowerCase() === "input",
    );
    expect(inputCombos.length).toBe(0);
  });

  it("overflowBehavior='cutoff' hides extra badges and shows +N overflow", () => {
    // Mock client/scroll widths to force overflow
    const measure = vi
      .spyOn(HTMLElement.prototype, "clientWidth", "get")
      .mockReturnValue(100);
    const scroll = vi
      .spyOn(HTMLElement.prototype, "scrollWidth", "get")
      .mockReturnValue(300);

    render(
      <MultiSelect>
        <MultiSelectTrigger>
          <MultiSelectValue placeholder="Pick..." overflowBehavior="cutoff" />
        </MultiSelectTrigger>
        <MultiSelectContent>
          <MultiSelectGroup>
            <MultiSelectItem value="a">Alpha</MultiSelectItem>
            <MultiSelectItem value="b">Beta</MultiSelectItem>
            <MultiSelectItem value="c">Charlie</MultiSelectItem>
          </MultiSelectGroup>
        </MultiSelectContent>
      </MultiSelect>,
    );

    const trigger = screen
      .getAllByRole("combobox")
      .find((el) => el.tagName.toLowerCase() === "button") as HTMLButtonElement;
    fireEvent.click(trigger);

    ["Alpha", "Beta", "Charlie"].forEach((name) => {
      fireEvent.click(screen.getByRole("option", { name }));
    });

    // Some badges will be hidden via inline style; but +N should show.
    // So, assert the overflow +N badge is present.
    expect(within(trigger).getByText(/\+\d+/)).toBeInTheDocument();

    measure.mockRestore();
    scroll.mockRestore();
  });

  it("throws if hook is used outside provider (context guard)", () => {
    // Intentionally reach into the file by importing a component that uses the hook without provider
    const Orphan = () => {
      // MultiSelectItem calls useMultiSelectContext in render
      return (
        <div>
          <MultiSelectItem value="x">X</MultiSelectItem>
        </div>
      );
    };

    // Expect render to throw the guard error
    expect(() => render(<Orphan />)).toThrow(
      /useMultiSelectContext must be used within a MultiSelectContext/,
    );
  });

  it("renders MultiSelectSeparator inside content", () => {
    render(
      <MultiSelect>
        <MultiSelectTrigger>
          <MultiSelectValue placeholder="Pick..." />
        </MultiSelectTrigger>
        <MultiSelectContent>
          <MultiSelectGroup heading="A">
            <MultiSelectItem value="a">Alpha</MultiSelectItem>
          </MultiSelectGroup>
          <MultiSelectSeparator />
          <MultiSelectGroup heading="B">
            <MultiSelectItem value="b">Beta</MultiSelectItem>
          </MultiSelectGroup>
        </MultiSelectContent>
      </MultiSelect>,
    );

    const trigger = screen
      .getAllByRole("combobox")
      .find((el) => el.tagName.toLowerCase() === "button") as HTMLButtonElement;
    fireEvent.click(trigger);

    expect(screen.getByRole("separator")).toBeInTheDocument();
  });

  it("does not remove a value when clickToRemove is false", () => {
    render(
      <MultiSelect>
        <MultiSelectTrigger>
          <MultiSelectValue placeholder="Pick..." clickToRemove={false} />
        </MultiSelectTrigger>
        <MultiSelectContent>
          <MultiSelectItem value="alpha">Alpha</MultiSelectItem>
        </MultiSelectContent>
      </MultiSelect>,
    );

    const trigger = screen
      .getAllByRole("combobox")
      .find((el) => el.tagName.toLowerCase() === "button") as HTMLButtonElement;
    fireEvent.click(trigger);

    const option = screen.getByRole("option", { name: "Alpha" });
    fireEvent.click(option);

    const badge = within(trigger).getByText("Alpha");
    expect(badge).toBeInTheDocument();

    // Clicking the badge should do nothing when clickToRemove is false
    fireEvent.click(badge);
    expect(within(trigger).getByText("Alpha")).toBeInTheDocument();
  });

  it("toggles from the controlled values after the parent changes them", async () => {
    const user = userEvent.setup();

    const Controlled = () => {
      const [values, setValues] = useState(["alpha", "beta"]);
      return (
        <>
          <MultiSelect values={values} onValuesChange={setValues}>
            <MultiSelectTrigger aria-label="Letters">
              <MultiSelectValue placeholder="Pick..." />
            </MultiSelectTrigger>
            <MultiSelectContent>
              <MultiSelectItem value="alpha">Alpha</MultiSelectItem>
              <MultiSelectItem value="beta">Beta</MultiSelectItem>
              <MultiSelectItem value="gamma">Gamma</MultiSelectItem>
            </MultiSelectContent>
          </MultiSelect>
          <button type="button" onClick={() => setValues([])}>
            Reset
          </button>
          <output>{values.join(",")}</output>
        </>
      );
    };
    render(<Controlled />);

    await user.click(screen.getByRole("button", { name: "Reset" }));
    await user.click(screen.getByRole("combobox", { name: "Letters" }));
    await user.click(screen.getByRole("option", { name: "Gamma" }));

    // The values removed by the parent do not come back.
    expect(screen.getByRole("status")).toHaveTextContent(/^gamma$/);
  });

  describe("controlled values", () => {
    interface ControlledLettersProps {
      initialValues?: string[];
      resetTo?: string[];
      isReadOnly?: boolean;
    }

    /**
     * MultiSelect controlled by a parent, which can reset the values like a form.
     * The parent passes a new array on every render, as forms often do.
     */
    const ControlledLetters = ({
      initialValues,
      resetTo,
      isReadOnly = false,
    }: ControlledLettersProps) => {
      const [values, setValues] = useState(initialValues);
      const [renderCount, setRenderCount] = useState(0);
      return (
        <>
          <MultiSelect
            values={values && [...values]}
            onValuesChange={isReadOnly ? undefined : setValues}
          >
            <MultiSelectTrigger aria-label="Letters">
              <MultiSelectValue placeholder="Pick letters" />
            </MultiSelectTrigger>
            <MultiSelectContent search={false}>
              <MultiSelectItem value="alpha">Alpha</MultiSelectItem>
              <MultiSelectItem value="beta">Beta</MultiSelectItem>
            </MultiSelectContent>
          </MultiSelect>
          <button type="button" onClick={() => setValues(resetTo)}>
            Reset
          </button>
          <button
            type="button"
            onClick={() => setRenderCount((count) => count + 1)}
          >
            Render {renderCount}
          </button>
        </>
      );
    };

    const getTrigger = () => screen.getByRole("combobox", { name: "Letters" });

    it("clears the selection after the parent resets the values to undefined", async () => {
      const user = userEvent.setup();
      render(<ControlledLetters />);

      await user.click(getTrigger());
      await user.click(screen.getByRole("option", { name: "Alpha" }));
      await user.keyboard("{Escape}");
      expect(getTrigger()).toHaveTextContent("Alpha");

      await user.click(screen.getByRole("button", { name: "Reset" }));
      expect(getTrigger()).toHaveTextContent("Pick letters");

      await user.click(getTrigger());
      await user.click(screen.getByRole("option", { name: "Beta" }));
      expect(getTrigger()).toHaveTextContent("Beta");
      expect(getTrigger()).not.toHaveTextContent("Alpha");
    });

    it("follows values that the parent changes", async () => {
      const user = userEvent.setup();
      render(
        <ControlledLetters initialValues={["alpha"]} resetTo={["beta"]} />,
      );

      await user.click(screen.getByRole("button", { name: "Reset" }));

      expect(getTrigger()).toHaveTextContent("Beta");
      expect(getTrigger()).not.toHaveTextContent("Alpha");
    });

    it("keeps the values of a parent that ignores changes", async () => {
      const user = userEvent.setup();
      render(<ControlledLetters initialValues={["alpha"]} isReadOnly />);

      await user.click(getTrigger());
      await user.click(screen.getByRole("option", { name: "Beta" }));

      expect(getTrigger()).toHaveTextContent("Alpha");
      expect(getTrigger()).not.toHaveTextContent("Beta");
    });

    it("keeps the values when the parent renders again", async () => {
      const user = userEvent.setup();
      render(<ControlledLetters initialValues={["alpha"]} />);

      await user.click(getTrigger());
      await user.click(screen.getByRole("option", { name: "Beta" }));
      await user.keyboard("{Escape}");
      await user.click(screen.getByRole("button", { name: /^Render/ }));

      expect(getTrigger()).toHaveTextContent("Alpha");
      expect(getTrigger()).toHaveTextContent("Beta");
    });
  });

  it("keeps items with the same text apart", async () => {
    const user = userEvent.setup();
    const onValuesChange = vi.fn();
    render(
      <MultiSelect onValuesChange={onValuesChange}>
        <MultiSelectTrigger aria-label="Participants">
          <MultiSelectValue placeholder="Pick participants" />
        </MultiSelectTrigger>
        <MultiSelectContent search={false}>
          <MultiSelectItem value="participant-1">Alex</MultiSelectItem>
          <MultiSelectItem value="participant-2">Alex</MultiSelectItem>
        </MultiSelectContent>
      </MultiSelect>,
    );

    await user.click(screen.getByRole("combobox", { name: "Participants" }));
    await user.keyboard("{ArrowDown}");
    const options = screen.getAllByRole("option");
    expect(
      options.map((option) => option.getAttribute("aria-selected")),
    ).toEqual(["false", "true"]);
    await user.keyboard("{Enter}");

    expect(onValuesChange).toHaveBeenCalledWith(["participant-2"]);
  });

  it("searches the rendered text of items, not their values", async () => {
    const user = userEvent.setup();
    const ParticipantName = ({ name }: { name: string }) => <b>{name}</b>;
    render(
      <MultiSelect>
        <MultiSelectTrigger aria-label="Participants">
          <MultiSelectValue placeholder="Pick participants" />
        </MultiSelectTrigger>
        <MultiSelectContent>
          <MultiSelectItem value="id-1">
            <ParticipantName name="Alex" />
          </MultiSelectItem>
          <MultiSelectItem value="id-2">Morgan</MultiSelectItem>
        </MultiSelectContent>
      </MultiSelect>,
    );

    await user.click(screen.getByRole("combobox", { name: "Participants" }));
    const search = screen.getByPlaceholderText("Search...");
    await user.type(search, "Alex");
    expect(screen.getByRole("option")).toHaveTextContent("Alex");

    await user.clear(search);
    await user.type(search, "id-2");
    expect(screen.queryByRole("option")).not.toBeInTheDocument();
  });

  describe("keyboard and assistive technology", () => {
    const Letters = ({ search = false }: { search?: boolean }) => (
      <MultiSelect defaultValues={["beta", "gamma"]}>
        <MultiSelectTrigger aria-label="Letters">
          <MultiSelectValue placeholder="Pick letters" />
        </MultiSelectTrigger>
        <MultiSelectContent search={search}>
          <MultiSelectItem value="alpha">Alpha</MultiSelectItem>
          <MultiSelectItem value="beta">Beta</MultiSelectItem>
          <MultiSelectItem value="gamma">Gamma</MultiSelectItem>
        </MultiSelectContent>
      </MultiSelect>
    );

    it("focuses the list, named after the trigger, and opens on the first selected option", async () => {
      const user = userEvent.setup();
      render(<Letters />);

      await user.tab();
      await user.keyboard("{Enter}");

      const listbox = screen.getByRole("listbox", { name: "Letters" });
      expect(listbox).toHaveFocus();
      expect(listbox).toHaveAttribute(
        "aria-activedescendant",
        screen.getByRole("option", { name: "Beta" }).id,
      );
      expect(
        screen
          .getAllByRole("option", { checked: true })
          .map((option) => option.textContent),
      ).toEqual(["Beta", "Gamma"]);
    });

    it("toggles options with the keyboard and keeps the focus in the list", async () => {
      const user = userEvent.setup();
      render(<Letters />);

      await user.tab();
      await user.keyboard("{Enter}");
      await user.keyboard("{ArrowUp}{Enter}");

      const listbox = screen.getByRole("listbox", { name: "Letters" });
      expect(listbox).toHaveFocus();
      expect(screen.getByRole("option", { name: "Alpha" })).toHaveAttribute(
        "aria-checked",
        "true",
      );

      await user.keyboard("{Escape}");
      const [trigger] = screen.getAllByRole("combobox", { name: "Letters" });
      expect(trigger).toHaveFocus();
      expect(trigger).toHaveTextContent("Alpha");
    });

    it("opens on a created option when no other option is selected", async () => {
      const user = userEvent.setup();
      render(
        <MultiSelect create defaultValues={["delta"]}>
          <MultiSelectTrigger aria-label="Letters">
            <MultiSelectValue />
          </MultiSelectTrigger>
          <MultiSelectContent>
            <MultiSelectItem value="alpha">Alpha</MultiSelectItem>
          </MultiSelectContent>
        </MultiSelect>,
      );

      await user.click(screen.getByRole("combobox"));

      expect(screen.getByPlaceholderText("Search...")).toHaveAttribute(
        "aria-activedescendant",
        screen.getByRole("option", { name: "delta" }).id,
      );
    });

    it("opens on the selected one of two options with the same text", async () => {
      const user = userEvent.setup();
      render(
        <MultiSelect defaultValues={["id-2"]}>
          <MultiSelectTrigger aria-label="Participants">
            <MultiSelectValue />
          </MultiSelectTrigger>
          <MultiSelectContent search={false}>
            <MultiSelectItem value="id-1">Alex</MultiSelectItem>
            <MultiSelectItem value="id-2">Alex</MultiSelectItem>
          </MultiSelectContent>
        </MultiSelect>,
      );

      await user.click(screen.getByRole("combobox"));

      const [first, second] = screen.getAllByRole("option");
      expect(first).toHaveAttribute("aria-selected", "false");
      expect(second).toHaveAttribute("aria-selected", "true");
      expect(second).toHaveAttribute("aria-checked", "true");
    });

    it("names the search input after the trigger", async () => {
      const user = userEvent.setup();
      render(<Letters search />);

      await user.tab();
      await user.keyboard("{Enter}");

      const input = screen.getByPlaceholderText("Search...");
      expect(input).toHaveFocus();
      expect(input).toHaveAccessibleName("Letters");
    });
  });

  describe("create", () => {
    const fruits = [
      { value: "apple", label: "Apple" },
      { value: "banana", label: "Banana" },
    ];

    const CreatableMultiSelect = (
      props: Omit<ComponentProps<typeof MultiSelect>, "children">,
    ) => (
      <MultiSelect {...props}>
        <MultiSelectTrigger aria-label="Fruits">
          <MultiSelectValue placeholder="Pick..." />
        </MultiSelectTrigger>
        <MultiSelectContent>
          {fruits.map((fruit) => (
            <MultiSelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </MultiSelectItem>
          ))}
        </MultiSelectContent>
      </MultiSelect>
    );

    // While the list is open, the search input is a combobox named after the trigger too.
    // The trigger comes first, because the list is rendered in a portal at the end of the document.
    const getTrigger = () => {
      const [trigger] = screen.getAllByRole("combobox", { name: "Fruits" });
      if (!trigger) throw new Error("Expected the trigger to exist");
      return trigger;
    };

    const openAndGetSearch = async (
      user: ReturnType<typeof userEvent.setup>,
    ) => {
      await user.click(getTrigger());
      return screen.getByPlaceholderText("Search...");
    };

    const queryCreateOption = () =>
      screen.queryByRole("option", { name: /^Create "/ });

    it("offers no create option by default", async () => {
      const user = userEvent.setup();
      render(<CreatableMultiSelect />);

      await user.type(await openAndGetSearch(user), "Mango");

      expect(queryCreateOption()).not.toBeInTheDocument();
      expect(screen.getByText("No results found.")).toBeVisible();
    });

    it("hides selected values without an item by default", () => {
      render(<CreatableMultiSelect values={["apple", "mango"]} />);

      expect(within(getTrigger()).getByText("Apple")).toBeInTheDocument();
      expect(within(getTrigger()).queryByText("mango")).not.toBeInTheDocument();
    });

    it("creates an option from the search term and selects it", async () => {
      const user = userEvent.setup();
      const onCreateOption = vi.fn();
      const onValuesChange = vi.fn();
      render(
        <CreatableMultiSelect
          defaultValues={["apple"]}
          create={{ onCreateOption }}
          onValuesChange={onValuesChange}
        />,
      );

      const search = await openAndGetSearch(user);
      await user.type(search, "Mango");
      // The create option replaces the empty message.
      expect(screen.queryByText("No results found.")).not.toBeInTheDocument();
      await user.click(screen.getByRole("option", { name: 'Create "Mango"' }));

      expect(onCreateOption).toHaveBeenCalledExactlyOnceWith("Mango");
      expect(onValuesChange).toHaveBeenLastCalledWith(["apple", "Mango"]);
      expect(within(getTrigger()).getByText("Mango")).toBeInTheDocument();
      // The search is cleared, and the created value is listed with the other options.
      expect(search).toHaveValue("");
      expect(screen.getByRole("option", { name: "Apple" })).toBeVisible();
      expect(screen.getByRole("option", { name: "Mango" })).toBeVisible();
      expect(queryCreateOption()).not.toBeInTheDocument();
    });

    it("removes a created option when it is deselected", async () => {
      const user = userEvent.setup();
      const onValuesChange = vi.fn();
      render(
        <CreatableMultiSelect
          defaultValues={["Mango"]}
          create
          onValuesChange={onValuesChange}
        />,
      );

      await openAndGetSearch(user);
      await user.click(screen.getByRole("option", { name: "Mango" }));

      expect(onValuesChange).toHaveBeenLastCalledWith([]);
      expect(
        screen.queryByRole("option", { name: "Mango" }),
      ).not.toBeInTheDocument();
      expect(within(getTrigger()).queryByText("Mango")).not.toBeInTheDocument();
    });

    it("creates with the keyboard", async () => {
      const user = userEvent.setup();
      const onValuesChange = vi.fn();
      render(<CreatableMultiSelect create onValuesChange={onValuesChange} />);

      getTrigger().focus();
      await user.keyboard("{Enter}");
      expect(screen.getByPlaceholderText("Search...")).toHaveFocus();

      // Without a matching option, the create option is the active one.
      await user.keyboard("Mango{Enter}");
      expect(onValuesChange).toHaveBeenLastCalledWith(["Mango"]);

      // With a matching option, the match stays first and the create option follows it.
      await user.keyboard("App{Enter}");
      expect(onValuesChange).toHaveBeenLastCalledWith(["Mango", "apple"]);
      await user.keyboard("{ArrowDown}{Enter}");
      expect(onValuesChange).toHaveBeenLastCalledWith([
        "Mango",
        "apple",
        "App",
      ]);
      expect(screen.getByPlaceholderText("Search...")).toHaveFocus();
    });

    it("keeps the create option next to the filtered options", async () => {
      const user = userEvent.setup();
      render(<CreatableMultiSelect create />);

      await user.type(await openAndGetSearch(user), "an");

      const options = screen.getAllByRole("option");
      expect(options.map((option) => option.textContent)).toEqual([
        "Banana",
        'Create "an"',
      ]);
    });

    it.each(["apple", "Apple", "  APPLE  ", "banana"])(
      "offers no create option for the existing option %j",
      async (term) => {
        const user = userEvent.setup();
        render(<CreatableMultiSelect create />);

        await user.type(await openAndGetSearch(user), term);

        expect(queryCreateOption()).not.toBeInTheDocument();
        expect(screen.getAllByRole("option")).toHaveLength(1);
      },
    );

    it("offers no create option for an option that differs only by its value", async () => {
      const user = userEvent.setup();
      render(
        <MultiSelect create>
          <MultiSelectTrigger aria-label="Countries">
            <MultiSelectValue placeholder="Pick..." />
          </MultiSelectTrigger>
          <MultiSelectContent>
            <MultiSelectItem value="us" badgeLabel="USA">
              United States
            </MultiSelectItem>
          </MultiSelectContent>
        </MultiSelect>,
      );

      await user.click(screen.getByRole("combobox", { name: "Countries" }));
      const search = screen.getByPlaceholderText("Search...");
      await user.type(search, "US");
      expect(queryCreateOption()).not.toBeInTheDocument();

      await user.clear(search);
      await user.type(search, "united states");
      expect(queryCreateOption()).not.toBeInTheDocument();

      // The badge label is not an option of the list.
      await user.clear(search);
      await user.type(search, "USA");
      expect(queryCreateOption()).toBeVisible();
    });

    it("offers no create option for an already created value", async () => {
      const user = userEvent.setup();
      const onValuesChange = vi.fn();
      render(<CreatableMultiSelect create onValuesChange={onValuesChange} />);

      const search = await openAndGetSearch(user);
      await user.type(search, "  Mango  {Enter}");
      // Surrounding whitespace is not part of the created value.
      expect(onValuesChange).toHaveBeenLastCalledWith(["Mango"]);

      await user.type(search, "mango");
      expect(queryCreateOption()).not.toBeInTheDocument();
      expect(screen.getByRole("option", { name: "Mango" })).toBeVisible();

      // Selecting the existing created value deselects it instead of adding a duplicate.
      await user.keyboard("{Enter}");
      expect(onValuesChange).toHaveBeenLastCalledWith([]);
    });

    it("offers no create option for a blank search term", async () => {
      const user = userEvent.setup();
      render(<CreatableMultiSelect create />);

      await user.type(await openAndGetSearch(user), "   ");

      expect(queryCreateOption()).not.toBeInTheDocument();
    });

    it("renders a custom create option and formats created values", async () => {
      const user = userEvent.setup();
      render(
        <CreatableMultiSelect
          create={{ render: (search) => `Add "${search}" as a new fruit` }}
          formatValue={(value) => `New: ${value}`}
        />,
      );

      await user.type(await openAndGetSearch(user), "Mango");
      await user.click(
        screen.getByRole("option", { name: 'Add "Mango" as a new fruit' }),
      );

      expect(within(getTrigger()).getByText("New: Mango")).toBeInTheDocument();
      expect(screen.getByRole("option", { name: "New: Mango" })).toBeVisible();
      // Options with an item keep their own label.
      await user.click(screen.getByRole("option", { name: "Apple" }));
      expect(within(getTrigger()).getByText("Apple")).toBeInTheDocument();
    });

    it("finds a created value by its formatted label", async () => {
      const user = userEvent.setup();
      render(
        <CreatableMultiSelect
          defaultValues={["m-1"]}
          create
          formatValue={() => "Mango"}
        />,
      );

      await user.type(await openAndGetSearch(user), "Mang");

      expect(screen.getByRole("option", { name: "Mango" })).toBeVisible();
    });

    it("shows values without an item when only formatValue is set", () => {
      render(
        <CreatableMultiSelect
          values={["apple", "archived-7"]}
          formatValue={(value) => `Archived (${value})`}
        />,
      );

      expect(within(getTrigger()).getByText("Apple")).toBeInTheDocument();
      expect(
        within(getTrigger()).getByText("Archived (archived-7)"),
      ).toBeInTheDocument();
    });

    it("needs the search input to create options", async () => {
      const user = userEvent.setup();
      render(
        <MultiSelect create defaultValues={["Mango"]}>
          <MultiSelectTrigger aria-label="Fruits">
            <MultiSelectValue placeholder="Pick..." />
          </MultiSelectTrigger>
          <MultiSelectContent search={false}>
            <MultiSelectItem value="apple">Apple</MultiSelectItem>
          </MultiSelectContent>
        </MultiSelect>,
      );

      await user.click(getTrigger());

      expect(
        screen.queryByPlaceholderText("Search..."),
      ).not.toBeInTheDocument();
      expect(queryCreateOption()).not.toBeInTheDocument();
      // Created values can still be deselected.
      expect(screen.getByRole("option", { name: "Mango" })).toBeVisible();
    });

    it("keeps a custom filter for the options", async () => {
      const user = userEvent.setup();
      render(
        <MultiSelect create>
          <MultiSelectTrigger aria-label="Fruits">
            <MultiSelectValue placeholder="Pick..." />
          </MultiSelectTrigger>
          <MultiSelectContent
            filter={(value, search) => (value.startsWith(search) ? 1 : 0)}
          >
            <MultiSelectItem value="apple">Apple</MultiSelectItem>
            <MultiSelectItem value="banana">Banana</MultiSelectItem>
          </MultiSelectContent>
        </MultiSelect>,
      );

      await user.click(getTrigger());
      await user.type(screen.getByPlaceholderText("Search..."), "B");

      expect(
        screen.getAllByRole("option").map((option) => option.textContent),
      ).toEqual(["Banana", 'Create "B"']);
    });

    it("clears created values when the parent resets the values", async () => {
      const user = userEvent.setup();
      const Resettable = () => {
        const [values, setValues] = useState<string[]>();
        return (
          <>
            <CreatableMultiSelect
              values={values}
              onValuesChange={setValues}
              create
            />
            <button type="button" onClick={() => setValues(undefined)}>
              Reset
            </button>
          </>
        );
      };
      render(<Resettable />);

      await user.type(await openAndGetSearch(user), "Mango{Enter}{Escape}");
      expect(getTrigger()).toHaveTextContent("Mango");

      await user.click(screen.getByRole("button", { name: "Reset" }));
      expect(getTrigger()).toHaveTextContent("Pick...");

      await openAndGetSearch(user);
      expect(
        screen.queryByRole("option", { name: "Mango" }),
      ).not.toBeInTheDocument();
    });

    it("follows controlled values that the parent changes", async () => {
      const user = userEvent.setup();
      const ids: Record<string, string> = { Mango: "fruit-1" };

      const Controlled = () => {
        const [values, setValues] = useState(["apple"]);
        return (
          <>
            <CreatableMultiSelect
              values={values}
              // Stores created options under an identifier, like a backend would.
              onValuesChange={(newValues) =>
                setValues(newValues.map((value) => ids[value] ?? value))
              }
              create
              formatValue={(value) => (value === "fruit-1" ? "Mango" : value)}
            />
            <output>{values.join(",")}</output>
          </>
        );
      };
      render(<Controlled />);

      const search = await openAndGetSearch(user);
      await user.type(search, "Mango{Enter}");
      expect(screen.getByRole("status")).toHaveTextContent("apple,fruit-1");
      expect(within(getTrigger()).getByText("Mango")).toBeInTheDocument();

      // The next change starts from the values of the parent, not from the value that was created.
      await user.click(screen.getByRole("option", { name: "Banana" }));
      expect(screen.getByRole("status")).toHaveTextContent(
        "apple,fruit-1,banana",
      );
    });
  });
});
