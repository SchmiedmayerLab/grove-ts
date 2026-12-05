//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * English messages of every Grove component, grouped by component.
 * They are the defaults for messages that are not provided to `GroveProvider`.
 *
 * Messages use the [ICU message syntax](https://next-intl.dev/docs/usage/translations#icu-messages).
 */
export const enMessages = {
  alertDialog: {
    cancel: "Cancel",
  },
  async: {
    entityName: "data",
  },
  breadcrumb: {
    label: "breadcrumb",
    more: "More",
    toggleMenu: "Show hidden breadcrumbs",
  },
  button: {
    loading: "Loading",
  },
  calendar: {
    time: "Time",
  },
  command: {
    dialogTitle: "Command Palette",
    dialogDescription: "Search for a command to run...",
    searchPlaceholder: "Search...",
    suggestions: "Suggestions",
    empty: "No results found",
  },
  confirmDeleteDialog: {
    title: "Deleting {entityName}",
    description:
      "Are you sure you want to proceed? This action cannot be undone.",
    items: "{items} will be deleted forever.",
    itemsTruncated: "{items} and {count} more will be deleted forever.",
    confirm: "Delete {entityName}",
    cancel: "Cancel",
  },
  consentDialog: {
    submitTooltip: "Please check the consent to proceed",
  },
  copyText: {
    label: 'Copy "{value}" to clipboard',
    copied: "Copied to clipboard",
  },
  dashboardLayout: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  dataTable: {
    search: "Search...",
    searchEntity: "Search {entityName}...",
    openActions: "Open actions",
    openItemActions: "Open actions for {itemName}",
    sortAscending: "Sort ascending by column",
    sortAscendingBy: "Sort ascending by {column} column",
    sortDescending: "Sort descending by column",
    sortDescendingBy: "Sort descending by {column} column",
    disableSorting: "Disable sorting by column",
    disableSortingBy: "Disable sorting by {column} column",
  },
  datePicker: {
    placeholder: "Pick a date",
    dates: "{count, plural, one {# date} other {# dates}}",
  },
  dialog: {
    close: "Close",
  },
  dropdownMenu: {
    open: "Open",
    edit: "Edit",
    rename: "Rename",
    delete: "Delete",
  },
  emptyState: {
    entityName: "results",
    message: "No {entityName} found.",
    messageWithTextFilter:
      'No {entityName} found for <filter>"{textFilter}"</filter> search.',
    messageWithFilters: "No {entityName} found for your selected filters.",
  },
  errorState: {
    message: "Fetching {entityName} failed. Please try again later.",
  },
  field: {
    moreInformation: "More information about the {label} field",
  },
  form: {
    unknownError: "Unknown error happened",
  },
  iconGrid: {
    loading: "Loading icons...",
    entityName: "icon",
    searchLabel: "Search icons",
    searchPlaceholder: "Search for an icon...",
  },
  iconPicker: {
    placeholder: "Select an icon",
  },
  infoButton: {
    label: "More information",
  },
  multiSelect: {
    searchPlaceholder: "Search...",
    empty: "No results found.",
    create: 'Create "{value}"',
  },
  navigationBlocker: {
    title: "Leave this page?",
    description: "You have unsaved changes that will be lost.",
    stay: "Stay",
    leave: "Leave anyway",
  },
  notFound: {
    title: "This {entityName} doesn't exist",
    description: "Please check your URL or return to {pageName}",
    action: "Go to {pageName}",
  },
  notification: {
    imageAlt: "Notification image",
  },
  pagination: {
    label: "pagination",
    previous: "Go to previous page",
    next: "Go to next page",
    morePages: "More pages",
  },
  popover: {
    close: "Close",
  },
  rangeCounter: {
    range: "{start}-{end} of {all}",
  },
  saveButton: {
    save: "Save",
    saved: "Saved",
    error: "Error",
  },
  select: {
    searchPlaceholder: "Search...",
    empty: "No results found.",
    create: 'Create "{value}"',
  },
  sheet: {
    close: "Close",
  },
  signInForm: {
    title: "Sign In",
    provider: "Sign in with {provider}",
    separator: "or",
    email: "Email",
    emailRequired: "Email is required",
    password: "Password",
    passwordRequired: "Password is required",
    submit: "Sign In",
    invalidCredentialsError:
      "Provided credentials are wrong. Please try again.",
    errorWithCode: "Sign in error: {code}. Please try again.",
    unknownError: "Unknown error. Please try again.",
  },
  slider: {
    minimum: "Minimum",
    maximum: "Maximum",
    thumb: "Value {position} of {count}",
  },
  spinner: {
    label: "Loading...",
  },
  statusDot: {
    none: "Status indicator",
    neutral: "Neutral status",
    brand: "Active status",
    success: "Success status",
    warning: "Warning status",
    danger: "Error status",
    info: "Information status",
  },
  timeSelect: {
    placeholder: "Select time",
  },
  toaster: {
    label: "Notifications",
    close: "Close toast",
  },
} as const;
