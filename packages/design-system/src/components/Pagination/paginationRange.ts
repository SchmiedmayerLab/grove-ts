//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

/**
 * Marks a gap of skipped pages in a pagination range.
 */
export const paginationDots = "dots";

type PaginationRangeItem = number | typeof paginationDots;

export interface PaginationRangeOptions {
  /**
   * Maximum number of available pages.
   */
  total: number;
  /**
   * Currently selected page, 1-based.
   */
  page: number;
  /**
   * Number of pages shown on each side of the current page.
   * @default 1
   */
  siblings?: number;
  /**
   * Number of pages always shown at the start and at the end.
   * @default 1
   */
  boundaries?: number;
}

const pagesFrom = (start: number, end: number) =>
  Array.from(
    { length: Math.max(end - start + 1, 0) },
    (_, index) => start + index,
  );

/**
 * Returns the page numbers to show, with {@link paginationDots} where pages are skipped.
 * Every range has the same length once pages are skipped, so the controls do not shift while paging.
 *
 * @example
 * ```ts
 * getPaginationRange({ total: 10, page: 5 }); // [1, "dots", 4, 5, 6, "dots", 10]
 * ```
 */
export const getPaginationRange = ({
  total,
  page,
  siblings = 1,
  boundaries = 1,
}: PaginationRangeOptions): PaginationRangeItem[] => {
  if (siblings * 2 + 3 + boundaries * 2 >= total) return pagesFrom(1, total);

  const leftSibling = Math.max(page - siblings, boundaries);
  const rightSibling = Math.min(page + siblings, total - boundaries);
  const showsLeftDots = leftSibling > boundaries + 2;
  const showsRightDots = rightSibling < total - (boundaries + 1);

  if (!showsLeftDots && showsRightDots)
    return [
      ...pagesFrom(1, siblings * 2 + boundaries + 2),
      paginationDots,
      ...pagesFrom(total - boundaries + 1, total),
    ];
  if (showsLeftDots && !showsRightDots)
    return [
      ...pagesFrom(1, boundaries),
      paginationDots,
      ...pagesFrom(total - (boundaries + 1 + siblings * 2), total),
    ];
  return [
    ...pagesFrom(1, boundaries),
    paginationDots,
    ...pagesFrom(leftSibling, rightSibling),
    paginationDots,
    ...pagesFrom(total - boundaries + 1, total),
  ];
};
