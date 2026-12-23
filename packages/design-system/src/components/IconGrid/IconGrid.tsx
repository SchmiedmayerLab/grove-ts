//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { rankings, rankItem } from "@tanstack/match-sorter-utils";
import { useVirtualizer } from "@tanstack/react-virtual";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import { Tooltip } from "radix-ui";
import { memo, useEffect, useMemo, useState } from "react";
import { usePortalContainer } from "@/GroveProvider";
import { times, upperFirst } from "@/utils/misc";
import { EmptyState } from "../EmptyState";
import type { iconsData } from "../IconPicker/iconsData";
import { ScrollArea } from "../ScrollArea";
import { Skeleton } from "../Skeleton";
import {
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "../Tooltip";

export type IconData = (typeof iconsData)[number];

let loadedIconsData: IconData[] | undefined;
let iconsDataPromise: Promise<IconData[]> | undefined;

/**
 * Loads the bundled icon metadata once and shares it between all grids.
 * A failed load is not cached, so a later mount retries it.
 */
const loadIconsData = () => {
  iconsDataPromise ??= import("../IconPicker/iconsData").then(
    ({ iconsData }) => (loadedIconsData = iconsData),
    (error: unknown) => {
      iconsDataPromise = undefined;
      throw error;
    },
  );
  return iconsDataPromise;
};

/**
 * Returns the bundled icon metadata while `enabled` is true, loading it on first use.
 * Grids that mount after the first load render the icons right away.
 */
const useIconsData = (enabled: boolean) => {
  const [iconsData, setIconsData] = useState(() => loadedIconsData);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    if (!enabled || iconsData) return;
    let isCurrent = true;
    loadIconsData().then(
      (data) => {
        if (isCurrent) setIconsData(data);
      },
      () => {
        if (isCurrent) setHasFailed(true);
      },
    );
    return () => {
      isCurrent = false;
    };
  }, [enabled, iconsData]);

  return {
    data: iconsData,
    isLoading: enabled && iconsData === undefined && !hasFailed,
  };
};

interface IconGridSkeletonProps {
  columns: number;
  visibleRows: number;
  rowHeight: number;
}

const IconGridSkeleton = ({
  columns,
  visibleRows,
  rowHeight,
}: IconGridSkeletonProps) => {
  return (
    <div
      data-slot="icon-grid-skeleton"
      data-testid="icon-grid-skeleton"
      className="grid w-full pr-2"
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
      }}
      aria-label="Loading icons..."
      aria-live="polite"
      role="status"
    >
      {times(columns * visibleRows, (index) => (
        <div
          key={index}
          className="flex size-full items-center justify-center"
          style={{ height: rowHeight }}
        >
          <Skeleton className="size-2/3 rounded-sm" />
        </div>
      ))}
    </div>
  );
};

interface IconRendererProps {
  name: IconName;
  showTooltip?: boolean;
}

const IconRenderer = memo(({ name, showTooltip }: IconRendererProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const portalContainer = usePortalContainer();
  return (
    <div
      data-testid={`icon-renderer-${name}`}
      className="relative flex size-full items-center justify-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <DynamicIcon name={name} className="size-2/3 opacity-80" />
      {/* We don't want to render the tooltip by default to make sure the icon picker is performant */}
      {isHovered && showTooltip && (
        <TooltipRoot disableHoverableContent>
          <TooltipTrigger asChild>
            <div
              data-testid={`icon-tooltip-trigger-${name}`}
              className="absolute inset-0 flex items-center justify-center"
              onMouseLeave={() => setIsHovered(false)}
            />
          </TooltipTrigger>
          <Tooltip.Portal container={portalContainer}>
            <TooltipContent
              data-testid="icon-tooltip"
              sideOffset={2}
              className="py-1 text-xs"
            >
              {upperFirst(name.split("-").join(" "))}
            </TooltipContent>
          </Tooltip.Portal>
        </TooltipRoot>
      )}
    </div>
  );
});

IconRenderer.displayName = "IconRenderer";

interface IconRowProps {
  icons: IconData[];
  onValueChange?: (value: IconName) => void;
  columns: number;
  showTooltip?: boolean;
}

const IconRow = memo(
  ({ icons, onValueChange, columns, showTooltip }: IconRowProps) => {
    return (
      <div
        className="grid size-full"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gridTemplateRows: "100%",
        }}
      >
        {icons.map((icon) => (
          <button
            type="button"
            key={icon.name}
            aria-label={upperFirst(icon.name.split("-").join(" "))}
            className="focus:bg-muted hover:bg-muted rounded-md transition outline-none"
            onClick={() => onValueChange?.(icon.name as IconName)}
          >
            <IconRenderer
              name={icon.name as IconName}
              showTooltip={showTooltip}
            />
          </button>
        ))}
      </div>
    );
  },
);

IconRow.displayName = "IconRow";

interface GridVirtualizerProps {
  icons: IconData[];
  onValueChange?: (value: IconName) => void;
  columns: number;
  rowHeight: number;
  showTooltip?: boolean;
  getScrollElement: () => HTMLDivElement | null;
}

const GridVirtualizer = ({
  icons,
  onValueChange,
  columns,
  rowHeight,
  showTooltip,
  getScrollElement,
}: GridVirtualizerProps) => {
  // Acknowledge, but ignore
  const rowVirtualizer = useVirtualizer({
    count: Math.ceil(icons.length / columns),
    getScrollElement,
    estimateSize: () => rowHeight,
    overscan: 4,
  });

  // Pre-compute and memoize all row data to ensure stable references
  const rowDataMap = useMemo(() => {
    const map = new Map<number, IconData[]>();
    const totalRows = Math.ceil(icons.length / columns);

    for (let rowIndex = 0; rowIndex < totalRows; rowIndex++) {
      const startIndex = rowIndex * columns;
      const endIndex = startIndex + columns;
      map.set(rowIndex, icons.slice(startIndex, endIndex));
    }
    return map;
  }, [icons, columns]);

  return (
    <div
      className="relative w-full"
      style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
    >
      {rowVirtualizer.getVirtualItems().map((virtualItem) => {
        const rowIcons = rowDataMap.get(virtualItem.index) ?? [];
        return (
          <div
            key={virtualItem.key}
            className="absolute top-0 left-0 w-full"
            style={{
              height: `${virtualItem.size}px`,
              transform: `translateY(${virtualItem.start}px)`,
            }}
          >
            <IconRow
              icons={rowIcons}
              onValueChange={onValueChange}
              columns={columns}
              showTooltip={showTooltip}
            />
          </div>
        );
      })}
    </div>
  );
};

export interface IconGridProps {
  searchTerm?: string;
  icons?: IconData[];
  onValueChange?: (value: IconName) => void;
  columns?: number;
  visibleRows?: number;
  rowHeight?: number;
  showTooltip?: boolean;
}

/**
 * Virtualized grid component for displaying and selecting icons.
 *
 * Features search filtering, virtualization for performance, and customizable dimensions.
 * Uses React Query to load icon data when no custom icons are provided.
 *
 * @example
 * ```tsx
 * // Basic usage with all icons
 * <IconGrid onValueChange={(icon) => setSelectedIcon(icon)} />
 * ```
 *
 * @example
 * ```tsx
 * // With custom icons and search
 * <IconGrid
 *   icons={customIcons}
 *   searchTerm="home"
 *   onValueChange={handleIconSelect}
 * />
 * ```
 *
 * @example
 * ```tsx
 * // Custom dimensions
 * <IconGrid
 *   columns={10}
 *   visibleRows={4}
 *   rowHeight={40}
 *   showTooltip={false}
 * />
 * ```
 */
export const IconGrid = ({
  searchTerm = "",
  icons,
  onValueChange,
  columns = 8,
  visibleRows = 8,
  rowHeight = 32,
  showTooltip = true,
}: IconGridProps) => {
  const [scrollViewRef, setScrollViewRef] = useState<HTMLDivElement | null>(
    null,
  );
  const { data: allIcons, isLoading } = useIconsData(!icons);
  const iconsToUse = icons ?? allIcons;

  const filteredIcons = useMemo(() => {
    if (!iconsToUse) return [];
    if (searchTerm.trim() === "") return iconsToUse;

    const rankedItems = iconsToUse.map((icon) => {
      const rankingInfo = rankItem(icon, searchTerm, {
        accessors: [
          { accessor: (item) => item.name, threshold: rankings.CONTAINS },
          {
            accessor: (item) => item.tags.join(" "),
            threshold: rankings.WORD_STARTS_WITH,
          },
          {
            accessor: (item) => item.categories.join(" "),
            threshold: rankings.WORD_STARTS_WITH,
          },
        ],
      });
      return { icon, rankingInfo };
    });
    const passedItems = rankedItems.filter((item) => item.rankingInfo.passed);
    const sortedItems = passedItems.toSorted(
      (a, b) => b.rankingInfo.rank - a.rankingInfo.rank,
    );
    return sortedItems.map((item) => item.icon);
  }, [searchTerm, iconsToUse]);

  if (isLoading) {
    return (
      <IconGridSkeleton
        columns={columns}
        visibleRows={visibleRows}
        rowHeight={rowHeight}
      />
    );
  }

  if (filteredIcons.length === 0) {
    return (
      <EmptyState
        entityName="icon"
        className="flex items-center justify-center"
        style={{ height: rowHeight * visibleRows }}
      />
    );
  }

  return (
    <TooltipProvider>
      <ScrollArea
        type="always"
        scrollViewRef={setScrollViewRef}
        className="pr-2"
        style={{ height: rowHeight * visibleRows }}
      >
        <GridVirtualizer
          icons={filteredIcons}
          onValueChange={onValueChange}
          columns={columns}
          rowHeight={rowHeight}
          showTooltip={showTooltip}
          getScrollElement={() => scrollViewRef}
        />
      </ScrollArea>
    </TooltipProvider>
  );
};
