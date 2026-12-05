//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Meta } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button";
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectTrigger,
  MultiSelectValue,
} from "./MultiSelect";

const meta: Meta<typeof MultiSelect> = {
  title: "Components/MultiSelect",
  component: MultiSelect,
  decorators: [
    (Story) => (
      <div className="w-100">
        <Story />
      </div>
    ),
  ],
};

export default meta;

export const Default = () => (
  <MultiSelect>
    <MultiSelectTrigger className="w-full max-w-100">
      <MultiSelectValue placeholder="Select fruit..." />
    </MultiSelectTrigger>
    <MultiSelectContent>
      <MultiSelectGroup>
        <MultiSelectItem value="apple">Apple</MultiSelectItem>
        <MultiSelectItem value="banana">Banana</MultiSelectItem>
        <MultiSelectItem value="cherry">Cherry</MultiSelectItem>
        <MultiSelectItem value="date">Date</MultiSelectItem>
        <MultiSelectItem value="fig">Fig</MultiSelectItem>
        <MultiSelectItem value="grape">Grape</MultiSelectItem>
      </MultiSelectGroup>
    </MultiSelectContent>
  </MultiSelect>
);
export const CustomSearchAndOverflow = () => (
  <MultiSelect>
    <MultiSelectTrigger className="w-full max-w-90 min-w-50">
      <MultiSelectValue
        placeholder="Select components..."
        overflowBehavior="cutoff"
      />
    </MultiSelectTrigger>
    <MultiSelectContent
      search={{ placeholder: "Search components...", emptyMessage: "No tags" }}
    >
      <MultiSelectGroup heading="Common">
        <MultiSelectItem value="button">Button</MultiSelectItem>
        <MultiSelectItem value="input">Input</MultiSelectItem>
        <MultiSelectItem value="select">Select</MultiSelectItem>
        <MultiSelectItem value="textarea">Textarea</MultiSelectItem>
        <MultiSelectItem value="card">Card</MultiSelectItem>
        <MultiSelectItem value="modal">Modal</MultiSelectItem>
        <MultiSelectItem value="tooltip">Tooltip</MultiSelectItem>
        <MultiSelectItem value="dropdown">Dropdown</MultiSelectItem>
        <MultiSelectItem value="badge">Badge</MultiSelectItem>
      </MultiSelectGroup>
    </MultiSelectContent>
  </MultiSelect>
);

/**
 * `create` adds an option that creates a value from the search term.
 * The created value is selected right away and the search is cleared.
 * The option is not offered for a search term that matches an existing option, ignoring case and surrounding whitespace.
 */
export const WithCreate = () => (
  <MultiSelect create defaultValues={["urgent"]}>
    <MultiSelectTrigger className="w-full max-w-100">
      <MultiSelectValue placeholder="Select or create tags..." />
    </MultiSelectTrigger>
    <MultiSelectContent search={{ placeholder: "Search or create tags..." }}>
      <MultiSelectGroup>
        <MultiSelectItem value="urgent">Urgent</MultiSelectItem>
        <MultiSelectItem value="follow-up">Follow-up</MultiSelectItem>
        <MultiSelectItem value="screening">Screening</MultiSelectItem>
      </MultiSelectGroup>
    </MultiSelectContent>
  </MultiSelect>
);

/**
 * Controlled usage with a custom create option.
 * `formatValue` formats the values that have no item, here the created ones.
 * A created value disappears from the list when it is deselected.
 */
export const WithCreateAndFormatValue = () => {
  const [values, setValues] = useState(["urgent", "pilot"]);
  return (
    <MultiSelect
      values={values}
      onValuesChange={setValues}
      create={{ render: (search) => `Add "${search}" as a new tag` }}
      formatValue={(value) => `New: ${value}`}
    >
      <MultiSelectTrigger className="w-full max-w-100">
        <MultiSelectValue placeholder="Select or create tags..." />
      </MultiSelectTrigger>
      <MultiSelectContent>
        <MultiSelectGroup>
          <MultiSelectItem value="urgent">Urgent</MultiSelectItem>
          <MultiSelectItem value="follow-up">Follow-up</MultiSelectItem>
          <MultiSelectItem value="screening">Screening</MultiSelectItem>
        </MultiSelectGroup>
      </MultiSelectContent>
    </MultiSelect>
  );
};

/**
 * `onCreateOption` lets the application keep created options.
 * Here they are added to the list of options, so they stay available after they are deselected.
 */
export const WithPersistedCreatedOptions = () => {
  const [options, setOptions] = useState(["Urgent", "Follow-up", "Screening"]);
  const [values, setValues] = useState<string[]>([]);
  return (
    <MultiSelect
      values={values}
      onValuesChange={setValues}
      create={{
        onCreateOption: (value) =>
          setOptions((prevOptions) => [...prevOptions, value]),
      }}
    >
      <MultiSelectTrigger className="w-full max-w-100">
        <MultiSelectValue placeholder="Select or create tags..." />
      </MultiSelectTrigger>
      <MultiSelectContent>
        <MultiSelectGroup>
          {options.map((option) => (
            <MultiSelectItem key={option} value={option}>
              {option}
            </MultiSelectItem>
          ))}
        </MultiSelectGroup>
      </MultiSelectContent>
    </MultiSelect>
  );
};

/**
 * With `aria-invalid` on the trigger, the trigger has a danger border and focus ring.
 */
export const Invalid = () => (
  <MultiSelect>
    <MultiSelectTrigger className="w-full max-w-100" aria-invalid>
      <MultiSelectValue placeholder="Select fruit..." />
    </MultiSelectTrigger>
    <MultiSelectContent>
      <MultiSelectGroup>
        <MultiSelectItem value="apple">Apple</MultiSelectItem>
        <MultiSelectItem value="banana">Banana</MultiSelectItem>
        <MultiSelectItem value="cherry">Cherry</MultiSelectItem>
      </MultiSelectGroup>
    </MultiSelectContent>
  </MultiSelect>
);

/**
 * The select follows its controlled values, also when the parent clears them with `undefined`, like a form reset.
 */
export const Controlled = () => {
  const [values, setValues] = useState<string[] | undefined>(["apple"]);
  return (
    <div className="space-y-4">
      <MultiSelect values={values} onValuesChange={setValues}>
        <MultiSelectTrigger className="w-full max-w-100">
          <MultiSelectValue placeholder="Select fruit..." />
        </MultiSelectTrigger>
        <MultiSelectContent>
          <MultiSelectItem value="apple">Apple</MultiSelectItem>
          <MultiSelectItem value="banana">Banana</MultiSelectItem>
          <MultiSelectItem value="cherry">Cherry</MultiSelectItem>
        </MultiSelectContent>
      </MultiSelect>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setValues(["banana", "cherry"])}
        >
          Set Banana and Cherry
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setValues(undefined)}
        >
          Reset
        </Button>
      </div>
      <p className="text-foreground-muted text-sm">
        Selected: {values?.length ? values.join(", ") : "None"}
      </p>
    </div>
  );
};

/**
 * Without search, the list takes focus when it opens, named after the trigger, and starts on the first selected option.
 * Move with the arrow keys, toggle with Enter, and close with Escape.
 */
export const KeyboardWithoutSearch = () => (
  <MultiSelect defaultValues={["cherry", "fig"]}>
    <MultiSelectTrigger aria-label="Fruits" className="w-full max-w-100">
      <MultiSelectValue placeholder="Select fruit..." />
    </MultiSelectTrigger>
    <MultiSelectContent search={false}>
      <MultiSelectItem value="apple">Apple</MultiSelectItem>
      <MultiSelectItem value="banana">Banana</MultiSelectItem>
      <MultiSelectItem value="cherry">Cherry</MultiSelectItem>
      <MultiSelectItem value="date">Date</MultiSelectItem>
      <MultiSelectItem value="fig">Fig</MultiSelectItem>
    </MultiSelectContent>
  </MultiSelect>
);
