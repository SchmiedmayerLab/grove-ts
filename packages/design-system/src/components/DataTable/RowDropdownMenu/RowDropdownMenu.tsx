//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { Ellipsis } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { useGroveTranslations } from "@/messages/messages";
import { Button } from "../../Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../DropdownMenu";

interface RowDropdownMenuProps extends Pick<
  ComponentProps<typeof DropdownMenuContent>,
  "align"
> {
  /**
   * Pass DropdownMenuContent children.
   */
  children?: ReactNode;
  /**
   * Unique name of an item
   */
  itemName?: string;
}

/**
 * Standard DataTable row actions dropdown menu.
 *
 * Typically used within a DataTable column definition to provide per-row actions.
 *
 * @example
 * ```tsx
 * // Basic usage inside a DataTable column
 * columnHelper.display({
 *   id: "actions",
 *   header: "",
 *   cell: (props) => (
 *     <RowDropdownMenu itemName={props.row.original.name}>
 *       <DropdownMenuItem asChild>
 *         <Link href="/details">View</Link>
 *       </DropdownMenuItem>
 *       <DropdownMenuItem onClick={() => handleDelete(props.row.original)}>
 *         Delete
 *       </DropdownMenuItem>
 *     </RowDropdownMenu>
 *   ),
 * });
 * ```
 */
export const RowDropdownMenu = ({
  children,
  itemName,
  align = "end",
}: RowDropdownMenuProps) => {
  const t = useGroveTranslations();
  return (
    <div data-slot="row-dropdown-menu" className="text-right">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="round"
            className="size-6"
            variant="ghost"
            aria-label={
              itemName
                ? t("dataTable.openItemActions", { itemName })
                : t("dataTable.openActions")
            }
          >
            <Ellipsis className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align}>{children}</DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
