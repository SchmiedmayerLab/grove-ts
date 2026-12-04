//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { ReactNode } from "react";
import { IntlProvider, useTranslations } from "use-intl";
import { z } from "zod";
import { ToggleSortButton } from "@/components/DataTable/ToggleSortButton";
import { Slider } from "@/components/Slider";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  Async,
  BreadcrumbsRoot,
  Breadcrumbs,
  Button,
  Calendar,
  Command,
  CommandDialogContent,
  CommandEmpty,
  CommandInput,
  CommandList,
  ConfirmDeleteDialog,
  ConsentDialog,
  ConsentDialogSubmit,
  CopyText,
  DashboardLayout,
  DataTable,
  DatePicker,
  Dialog,
  DialogContent,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuDeleteItem,
  DropdownMenuEditItem,
  DropdownMenuOpenItem,
  DropdownMenuRenameItem,
  EmptyState,
  enMessages,
  Field,
  FormError,
  type GroveMessages,
  GroveProvider,
  type GroveProviderProps,
  IconGrid,
  IconPicker,
  IconSearchGrid,
  InfoButton,
  Input,
  MultiSelect,
  MultiSelectContent,
  MultiSelectTrigger,
  NavigationBlocker,
  NotFound,
  Notification,
  Pagination,
  PaginationEllipsis,
  PaginationNext,
  PaginationPrevious,
  PopoverCloseX,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
  RangeCounter,
  RowDropdownMenu,
  SaveButton,
  Select,
  SelectContent,
  SelectTrigger,
  Sheet,
  SheetContent,
  SignInForm,
  type SignInError,
  Spinner,
  StatusDot,
  TimeSelect,
  Toaster,
  useForm,
} from "@/index";
import { TestProviders } from "@/tests/helpers";

const router: GroveProviderProps["router"] = {
  Link: (props) => <a {...props} />,
};

type User = ReturnType<typeof userEvent.setup>;

type MessageKey = {
  [
    Component in keyof GroveMessages
  ]: `${Component}.${keyof GroveMessages[Component] & string}`;
}[keyof GroveMessages];

const messageKeys = Object.entries(enMessages).flatMap(
  ([component, messages]) =>
    Object.keys(messages).map((key) => `${component}.${key}`),
);

/**
 * Replaces the text of every message with its key and keeps the arguments,
 * so that the rendered output reveals which messages are used.
 */
const keyMessages = Object.fromEntries(
  Object.entries(enMessages).map(([component, messages]) => [
    component,
    Object.fromEntries(
      Object.entries(messages).map(([key, message]) => [
        key,
        [`[${component}.${key}]`, ...(message.match(/\{\w+\}/g) ?? [])].join(
          " ",
        ),
      ]),
    ),
  ]),
) as unknown as GroveMessages;

const Form = () => {
  const form = useForm({ formSchema: z.object({ email: z.string() }) });
  return (
    <Field
      control={form.control}
      name="email"
      label="Email"
      tooltip="Tooltip"
      render={({ field }) => <Input {...field} />}
    />
  );
};

const FormWithUnknownError = () => {
  const form = useForm({ formSchema: z.object({}) });
  return (
    <>
      <FormError formError={form.formError} />
      <Button onClick={() => form.setFormError({})}>Fail</Button>
    </>
  );
};

const createSortHeader = (nextSorting: "asc" | "desc" | false) =>
  ({
    column: {
      getIsSorted: () => false,
      getNextSortingOrder: () => nextSorting,
      getToggleSortingHandler: () => undefined,
    },
  }) as unknown as Parameters<typeof ToggleSortButton>[0]["header"];

interface TestCase {
  name: string;
  node: ReactNode;
  keys: MessageKey[];
  interact?: (user: User) => Promise<void>;
}

const clickFirstButton = async (user: User) => {
  const [button] = screen.getAllByRole("button");
  if (!button) throw new Error("Missing button.");
  await user.click(button);
};

const renderSignInForm = (error: SignInError) => {
  const signIn = vi.fn().mockRejectedValue(new Error("Sign-in failed"));
  return (
    <SignInForm
      providers={[{ name: "Google", signIn }]}
      onEmailPasswordSubmit={signIn}
      mapError={() => error}
    />
  );
};

const testCases: TestCase[] = [
  {
    name: "Slider",
    node: (
      <>
        <Slider defaultValue={[1, 2]} />
        <Slider defaultValue={[1, 2, 3]} />
      </>
    ),
    keys: ["slider.minimum", "slider.maximum", "slider.thumb"],
  },
  {
    name: "AlertDialogCancel",
    node: (
      <AlertDialog open>
        <AlertDialogContent>
          <AlertDialogCancel />
        </AlertDialogContent>
      </AlertDialog>
    ),
    keys: ["alertDialog.cancel"],
  },
  {
    name: "Async",
    node: <Async error>content</Async>,
    keys: ["async.entityName", "errorState.message"],
  },
  {
    name: "BreadcrumbsRoot",
    node: <BreadcrumbsRoot />,
    keys: ["breadcrumb.label"],
  },
  {
    name: "Breadcrumbs",
    node: (
      <Breadcrumbs
        breadcrumbs={["a", "b", "c", "d"].map((label) => ({
          label,
          href: `/${label}`,
        }))}
      />
    ),
    keys: ["breadcrumb.label", "breadcrumb.more", "breadcrumb.toggleMenu"],
  },
  { name: "Button", node: <Button isPending />, keys: ["button.loading"] },
  {
    name: "Calendar with a time picker",
    node: <Calendar mode="single" showTimePicker />,
    keys: ["calendar.time"],
  },
  {
    name: "CommandDialogContent",
    node: (
      <Dialog open>
        <CommandDialogContent>
          <CommandInput />
        </CommandDialogContent>
      </Dialog>
    ),
    keys: [
      "command.dialogTitle",
      "command.dialogDescription",
      "command.searchPlaceholder",
    ],
  },
  {
    name: "Command",
    node: (
      <Command>
        <CommandList>
          <CommandEmpty />
        </CommandList>
      </Command>
    ),
    keys: ["command.suggestions", "command.empty"],
  },
  {
    name: "ConfirmDeleteDialog",
    node: (
      <ConfirmDeleteDialog
        open
        entityName="user"
        itemName="Jane"
        onDelete={vi.fn()}
      />
    ),
    keys: [
      "confirmDeleteDialog.title",
      "confirmDeleteDialog.description",
      "confirmDeleteDialog.items",
      "confirmDeleteDialog.confirm",
      "confirmDeleteDialog.cancel",
    ],
  },
  {
    name: "ConfirmDeleteDialog with truncated items",
    node: (
      <ConfirmDeleteDialog
        open
        itemName={["a", "b", "c", "d", "e"]}
        onDelete={vi.fn()}
      />
    ),
    keys: ["confirmDeleteDialog.itemsTruncated"],
  },
  {
    name: "ConsentDialog",
    node: (
      <ConsentDialog open>
        <ConsentDialogSubmit>Submit</ConsentDialogSubmit>
      </ConsentDialog>
    ),
    keys: ["consentDialog.submitTooltip"],
    interact: (user) => user.hover(screen.getByRole("button")),
  },
  {
    name: "CopyText and Toaster",
    node: (
      <>
        <CopyText>value</CopyText>
        <Toaster closeButton />
      </>
    ),
    keys: [
      "copyText.label",
      "copyText.copied",
      "toaster.label",
      "toaster.close",
    ],
    interact: clickFirstButton,
  },
  {
    name: "DashboardLayout",
    node: <DashboardLayout />,
    keys: ["dashboardLayout.openMenu"],
  },
  {
    name: "DashboardLayout with an open menu",
    node: <DashboardLayout />,
    keys: ["dashboardLayout.closeMenu"],
    interact: clickFirstButton,
  },
  {
    name: "DataTable",
    node: <DataTable data={[]} columns={[]} />,
    keys: ["dataTable.search"],
  },
  {
    name: "DataTable with an entity name",
    node: <DataTable data={[]} columns={[]} entityName="users" />,
    keys: ["dataTable.searchEntity"],
  },
  {
    name: "RowDropdownMenu",
    node: (
      <>
        <RowDropdownMenu />
        <RowDropdownMenu itemName="Jane" />
      </>
    ),
    keys: ["dataTable.openActions", "dataTable.openItemActions"],
  },
  {
    name: "DropdownMenu action items",
    node: (
      <DropdownMenu open>
        <DropdownMenuContent container={null}>
          <DropdownMenuOpenItem />
          <DropdownMenuEditItem />
          <DropdownMenuRenameItem />
          <DropdownMenuDeleteItem />
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    keys: [
      "dropdownMenu.open",
      "dropdownMenu.edit",
      "dropdownMenu.rename",
      "dropdownMenu.delete",
    ],
  },
  {
    name: "ToggleSortButton",
    node: (["asc", "desc", false] as const).map((nextSorting) => (
      <div key={String(nextSorting)}>
        <ToggleSortButton header={createSortHeader(nextSorting)} />
        <ToggleSortButton header={createSortHeader(nextSorting)}>
          Name
        </ToggleSortButton>
      </div>
    )),
    keys: [
      "dataTable.sortAscending",
      "dataTable.sortAscendingBy",
      "dataTable.sortDescending",
      "dataTable.sortDescendingBy",
      "dataTable.disableSorting",
      "dataTable.disableSortingBy",
    ],
  },
  {
    name: "DatePicker",
    node: <DatePicker />,
    keys: ["datePicker.placeholder"],
  },
  {
    name: "DatePicker with several dates",
    node: (
      <DatePicker
        mode="multiple"
        selected={[new Date(2026, 0, 5), new Date(2026, 0, 9)]}
      />
    ),
    keys: ["datePicker.dates"],
  },
  {
    name: "Dialog",
    node: (
      <Dialog open>
        <DialogContent />
      </Dialog>
    ),
    keys: ["dialog.close"],
  },
  {
    name: "EmptyState",
    node: (
      <>
        <EmptyState />
        <EmptyState textFilter="Jane" />
        <EmptyState hasFilters />
      </>
    ),
    keys: [
      "emptyState.entityName",
      "emptyState.message",
      "emptyState.messageWithTextFilter",
      "emptyState.messageWithFilters",
    ],
  },
  { name: "Field", node: <Form />, keys: ["field.moreInformation"] },
  {
    name: "useForm with an unknown error",
    node: <FormWithUnknownError />,
    keys: ["form.unknownError"],
    interact: clickFirstButton,
  },
  {
    name: "IconGrid while loading",
    node: <IconGrid />,
    keys: ["iconGrid.loading"],
  },
  {
    name: "IconSearchGrid",
    node: <IconSearchGrid icons={[]} />,
    keys: [
      "iconGrid.entityName",
      "iconGrid.searchLabel",
      "iconGrid.searchPlaceholder",
    ],
  },
  {
    name: "IconPicker",
    node: <IconPicker />,
    keys: ["iconPicker.placeholder"],
  },
  { name: "InfoButton", node: <InfoButton />, keys: ["infoButton.label"] },
  {
    name: "MultiSelect",
    node: (
      <MultiSelect>
        <MultiSelectTrigger />
        <MultiSelectContent>{null}</MultiSelectContent>
      </MultiSelect>
    ),
    keys: ["multiSelect.searchPlaceholder", "multiSelect.empty"],
    interact: (user) => user.click(screen.getByRole("combobox")),
  },
  {
    name: "MultiSelect with a creatable option",
    node: (
      <MultiSelect create>
        <MultiSelectTrigger />
        <MultiSelectContent>{null}</MultiSelectContent>
      </MultiSelect>
    ),
    keys: ["multiSelect.create"],
    interact: async (user) => {
      await user.click(screen.getByRole("combobox"));
      await user.keyboard("Mango");
    },
  },
  {
    name: "NavigationBlocker",
    node: <NavigationBlocker status="blocked" />,
    keys: [
      "navigationBlocker.title",
      "navigationBlocker.description",
      "navigationBlocker.stay",
      "navigationBlocker.leave",
    ],
  },
  {
    name: "NotFound",
    node: (
      <NotFound
        entityName="user"
        backPage={{ name: "users", href: "/users" }}
      />
    ),
    keys: ["notFound.title", "notFound.description", "notFound.action"],
  },
  {
    name: "Notification",
    node: <Notification title="Title" isRead={false} image="/image.png" />,
    keys: ["notification.imageAlt"],
  },
  {
    name: "Pagination",
    node: (
      <Pagination>
        <PaginationPrevious />
        <PaginationEllipsis />
        <PaginationNext />
      </Pagination>
    ),
    keys: [
      "pagination.label",
      "pagination.previous",
      "pagination.morePages",
      "pagination.next",
    ],
  },
  {
    name: "Popover",
    node: (
      <PopoverRoot open>
        <PopoverTrigger />
        <PopoverContent>
          <PopoverCloseX />
        </PopoverContent>
      </PopoverRoot>
    ),
    keys: ["popover.close"],
  },
  {
    name: "RangeCounter",
    node: <RangeCounter start={1} end={2} all={3} />,
    keys: ["rangeCounter.range"],
  },
  {
    name: "SaveButton",
    node: (
      <>
        <SaveButton />
        <SaveButton isSuccess />
        <SaveButton isError />
      </>
    ),
    keys: ["saveButton.save", "saveButton.saved", "saveButton.error"],
  },
  {
    name: "Select without matches",
    node: (
      <Select search>
        <SelectTrigger />
        <SelectContent>{null}</SelectContent>
      </Select>
    ),
    keys: ["select.searchPlaceholder", "select.empty"],
    interact: (user) => user.click(screen.getByRole("combobox")),
  },
  {
    name: "Select with creation",
    node: (
      <Select search create>
        <SelectTrigger />
        <SelectContent>{null}</SelectContent>
      </Select>
    ),
    keys: ["select.create"],
    interact: async (user) => {
      await user.click(screen.getByRole("combobox"));
      await user.type(
        screen.getByPlaceholderText("[select.searchPlaceholder]"),
        "new",
      );
    },
  },
  {
    name: "Sheet",
    node: (
      <Sheet open>
        <SheetContent />
      </Sheet>
    ),
    keys: ["sheet.close"],
  },
  {
    name: "SignInForm with an empty form",
    node: renderSignInForm({ type: "unknown" }),
    keys: [
      "signInForm.title",
      "signInForm.provider",
      "signInForm.separator",
      "signInForm.email",
      "signInForm.emailRequired",
      "signInForm.password",
      "signInForm.passwordRequired",
      "signInForm.submit",
    ],
    interact: (user) =>
      user.click(screen.getByRole("button", { name: "[signInForm.submit]" })),
  },
  {
    name: "SignInForm with invalid credentials",
    node: renderSignInForm({ type: "invalidCredentials" }),
    keys: ["signInForm.invalidCredentialsError"],
    interact: async (user) => {
      await user.type(
        screen.getByLabelText("[signInForm.email]"),
        "jane@example.com",
      );
      await user.type(
        screen.getByLabelText("[signInForm.password]"),
        "synthetic{Enter}",
      );
    },
  },
  {
    name: "SignInForm with an error code",
    node: renderSignInForm({ type: "unknown", code: "some-code" }),
    keys: ["signInForm.errorWithCode"],
    interact: clickFirstButton,
  },
  {
    name: "SignInForm with an unknown error",
    node: renderSignInForm({ type: "unknown" }),
    keys: ["signInForm.unknownError"],
    interact: clickFirstButton,
  },
  { name: "Spinner", node: <Spinner />, keys: ["spinner.label"] },
  {
    name: "StatusDot",
    node: (
      <>
        <StatusDot intent={null} />
        <StatusDot />
        <StatusDot intent="brand" />
        <StatusDot intent="success" />
        <StatusDot intent="warning" />
        <StatusDot intent="danger" />
        <StatusDot intent="info" />
      </>
    ),
    keys: [
      "statusDot.none",
      "statusDot.neutral",
      "statusDot.brand",
      "statusDot.success",
      "statusDot.warning",
      "statusDot.danger",
      "statusDot.info",
    ],
  },
  {
    name: "TimeSelect",
    node: <TimeSelect onChange={vi.fn()} />,
    keys: ["timeSelect.placeholder"],
  },
];

describe("Grove messages", () => {
  it.each(testCases)("translates $name", async ({ node, keys, interact }) => {
    const user = userEvent.setup();
    render(
      <TestProviders>
        <GroveProvider router={router} messages={keyMessages}>
          {node}
        </GroveProvider>
      </TestProviders>,
    );
    await interact?.(user);

    await vi.waitFor(() => {
      const html = document.documentElement.innerHTML;
      const missingKeys = keys.filter((key) => !html.includes(`[${key}]`));
      expect(missingKeys).toEqual([]);
    });
  });

  it("has a test case for every message", () => {
    const testedKeys = new Set(testCases.flatMap(({ keys }) => keys));
    expect(testedKeys).toEqual(new Set(messageKeys));
  });

  it("uses English outside of GroveProvider", () => {
    render(<InfoButton />);
    expect(
      screen.getByRole("button", { name: "More information" }),
    ).toBeInTheDocument();
  });

  it("falls back to English for messages that are not provided", () => {
    render(
      <GroveProvider
        router={router}
        locale="de"
        messages={{
          pagination: { next: "Nächste Seite", previous: undefined },
        }}
      >
        <PaginationPrevious />
        <PaginationNext />
        <InfoButton />
      </GroveProvider>,
    );

    for (const name of [
      "Nächste Seite",
      "Go to previous page",
      "More information",
    ])
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
  });

  it("supports plural forms of the locale and React nodes as arguments", () => {
    render(
      <GroveProvider
        router={router}
        locale="pl"
        messages={{
          confirmDeleteDialog: {
            itemsTruncated:
              "{items} i {count, plural, one {# inny} few {# inne} other {# innych}}.",
          },
          notFound: { title: "Nie znaleziono: {entityName}" },
        }}
      >
        <ConfirmDeleteDialog
          open
          itemName={["a", "b", "c", "d", "e"]}
          onDelete={vi.fn()}
        />
        <NotFound
          entityName={<b>użytkownik</b>}
          backPage={{ name: "lista", href: "/" }}
        />
      </GroveProvider>,
    );

    expect(screen.getByRole("alertdialog")).toHaveTextContent("a, b i 3 inne.");
    expect(
      screen.getByText("użytkownik", { selector: "b" }).parentElement,
    ).toHaveTextContent("Nie znaleziono: użytkownik");
  });

  it("does not replace the messages of the application", () => {
    const ApplicationTitle = () => <h1>{useTranslations("app")("title")}</h1>;
    render(
      <IntlProvider locale="pl" messages={{ app: { title: "Tytuł" } }}>
        <GroveProvider router={router} messages={keyMessages}>
          <ApplicationTitle />
        </GroveProvider>
      </IntlProvider>,
    );

    expect(screen.getByRole("heading")).toHaveTextContent("Tytuł");
  });
});
