//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { createDataTableColumnHelper } from "./DataTable.utils";

export const peopleData = [
  {
    name: "John",
    age: 52,
    updatedAt: new Date(2019, 1, 12, 23, 31),
  },
  {
    name: "Doe",
    age: 19,
    updatedAt: null,
  },
  {
    name: "Lorem",
    age: 24,
    updatedAt: new Date(2023, 6, 3, 12, 33),
  },
  {
    name: "Anna",
    age: 47,
    updatedAt: new Date(2022, 8, 24, 19, 11),
  },
  {
    name: "Mark",
    age: 18,
    updatedAt: null,
  },
  {
    name: "Ralph",
    age: 12,
    updatedAt: new Date(2016, 3, 7, 4, 17),
  },
  {
    name: "Jasmine",
    age: 34,
    updatedAt: new Date(2024, 0, 9, 3, 58),
  },
];

export type Person = (typeof peopleData)[number];

export const columnHelper = createDataTableColumnHelper<Person>();

export const peopleColumn = {
  name: columnHelper.accessor("name", { header: "Name", id: "name" }),
  age: columnHelper.accessor("age", {
    header: "Age",
    id: "age",
    filterFn: "equals",
  }),
};

export const peopleColumns = columnHelper.columns([
  peopleColumn.name,
  peopleColumn.age,
]);

export const visitsData = [
  {
    participant: "P-0001",
    site: "North Campus Clinic",
    contact: "coordinator.north-campus@study-site.example.org",
    notes:
      "Completed the baseline questionnaire and the six-minute walk test. Reported mild shortness of breath on stairs and asked to move the next visit to a morning slot.",
    steps: 8421,
  },
  {
    participant: "P-0002",
    site: "Riverside",
    contact: "riverside@study-site.example.org",
    notes: "No changes since the last visit.",
    steps: 12034,
  },
  {
    participant: "P-0003",
    site: "Downtown Cardiology Research Center",
    contact: "downtown.cardiology.research-center@study-site.example.org",
    notes:
      "Wearable was not synced for nine days. Device replaced, pairing verified, and the participant was shown how to check the sync status in the app.",
    steps: 3310,
  },
  {
    participant: "P-0004",
    site: "Riverside",
    contact: "riverside@study-site.example.org",
    notes: "Rescheduled.",
    steps: 9977,
  },
];

export type Visit = (typeof visitsData)[number];

export const visitColumnHelper = createDataTableColumnHelper<Visit>();
