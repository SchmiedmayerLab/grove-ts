//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { useDebounce } from "use-debounce";
import { useGroveTranslations } from "@/messages/messages";
import { Input } from "../../Input";
import { IconGrid, type IconGridProps } from "../IconGrid";

export interface IconSearchGridProps extends Omit<IconGridProps, "searchTerm"> {
  searchPlaceholder?: string;
}

/**
 * Icon grid with integrated search input and debounced filtering.
 *
 * Combines a search input with the IconGrid component.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <IconSearchGrid onValueChange={(icon) => setIcon(icon)} />
 * ```
 *
 * @example
 * ```tsx
 * // Custom placeholder and dimensions
 * <IconSearchGrid
 *   searchPlaceholder="Find your perfect icon..."
 *   columns={8}
 *   visibleRows={6}
 *   onValueChange={handleSelection}
 * />
 * ```
 */
export const IconSearchGrid = ({
  searchPlaceholder,
  ...iconGridProps
}: IconSearchGridProps) => {
  const t = useGroveTranslations();
  const [searchTerm, setSearchTerm] = useDebounce("", 200);
  return (
    <div data-slot="icon-search-grid" className="flex flex-col gap-4">
      <div className="pr-2">
        <Input
          type="search"
          aria-label={t("iconGrid.searchLabel")}
          placeholder={searchPlaceholder ?? t("iconGrid.searchPlaceholder")}
          onChange={(event) => setSearchTerm(event.target.value)}
          className="[&::-webkit-search-cancel-button]:appearance-none"
        />
      </div>
      <IconGrid searchTerm={searchTerm} {...iconGridProps} />
    </div>
  );
};
