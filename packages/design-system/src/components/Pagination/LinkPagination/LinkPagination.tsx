//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { useGroveContext } from "@/GroveProvider";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationItemContainer,
  PaginationNext,
  PaginationNextIcon,
  PaginationPrevious,
  PaginationPreviousIcon,
} from "../Pagination";
import {
  getPaginationRange,
  type PaginationRangeOptions,
  paginationDots,
} from "../paginationRange";

export interface LinkPaginationProps extends PaginationRangeOptions {
  /**
   * Shows the previous and next page links.
   * @default true
   */
  showControls?: boolean;
  /**
   * Translates page number to URL.
   *
   * @example
   * ```ts
   * (page) => "/users?page=" + page
   * ```
   */
  getHref: (page: number) => string;
}

/**
 * Complete link-based pagination.
 */
export const LinkPagination = ({
  total,
  page,
  getHref,
  siblings,
  boundaries,
  showControls = true,
}: LinkPaginationProps) => {
  const {
    router: { Link },
  } = useGroveContext();
  const range = getPaginationRange({ total, page, siblings, boundaries });

  return (
    <Pagination>
      <PaginationContent>
        {showControls && page > 1 && (
          <PaginationItemContainer>
            <PaginationPrevious asChild>
              <Link href={getHref(page - 1)}>
                <PaginationPreviousIcon />
              </Link>
            </PaginationPrevious>
          </PaginationItemContainer>
        )}
        {range.map((rangePage, index) => {
          if (rangePage === paginationDots)
            return (
              <PaginationItemContainer
                key={index < range.length / 2 ? "dots-start" : "dots-end"}
              >
                <PaginationEllipsis />
              </PaginationItemContainer>
            );
          return (
            <PaginationItemContainer key={rangePage}>
              <PaginationItem asChild isActive={rangePage === page}>
                <Link href={getHref(rangePage)}>{rangePage}</Link>
              </PaginationItem>
            </PaginationItemContainer>
          );
        })}
        {showControls && page < total && (
          <PaginationItemContainer>
            <PaginationNext asChild>
              <Link href={getHref(page + 1)}>
                <PaginationNextIcon />
              </Link>
            </PaginationNext>
          </PaginationItemContainer>
        )}
      </PaginationContent>
    </Pagination>
  );
};
