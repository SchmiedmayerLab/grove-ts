//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import type { Header, RowData } from "@tanstack/react-table";
import { ArrowDownAZ, ArrowUpZA } from "lucide-react";
import type { ReactNode } from "react";
import { useGroveTranslations } from "@/messages/messages";
import { Button } from "../Button";
import type { DataTableFeatures } from "./DataTable.utils";

interface ToggleSortButtonProps<Data extends RowData> {
  children?: ReactNode;
  header: Header<DataTableFeatures, Data>;
}

/**
 * Button displayed over sortable column header name.
 * Shows the current sorting direction and allows toggling it.
 */
export const ToggleSortButton = <Data extends RowData>({
  children,
  header,
}: ToggleSortButtonProps<Data>) => {
  const t = useGroveTranslations();
  const isSorted = header.column.getIsSorted();

  const nextSorting = header.column.getNextSortingOrder();
  let sortingAction: "disableSorting" | "sortAscending" | "sortDescending" =
    "disableSorting";
  if (nextSorting === "asc") sortingAction = "sortAscending";
  else if (nextSorting === "desc") sortingAction = "sortDescending";

  const label =
    typeof children === "string" && children
      ? t(`dataTable.${sortingAction}By`, { column: children })
      : t(`dataTable.${sortingAction}`);

  let sortingIcon = <span aria-hidden className="size-4" />;
  if (isSorted === "asc") sortingIcon = <ArrowDownAZ className="size-4" />;
  else if (isSorted === "desc") sortingIcon = <ArrowUpZA className="size-4" />;

  return (
    <Button
      data-slot="toggle-sort-button"
      size="sm"
      variant="ghost"
      className="relative -left-2 w-full justify-start px-2 text-inherit"
      onClick={header.column.getToggleSortingHandler()}
      aria-label={label}
    >
      {children}
      {sortingIcon}
    </Button>
  );
};
