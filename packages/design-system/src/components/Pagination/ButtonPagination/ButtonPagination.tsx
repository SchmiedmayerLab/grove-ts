//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationItemContainer,
  PaginationNext,
  PaginationPrevious,
} from "../Pagination";
import {
  getPaginationRange,
  type PaginationRangeOptions,
  paginationDots,
} from "../paginationRange";

export interface ButtonPaginationProps extends PaginationRangeOptions {
  onPageChange: (page: number) => void;
  /**
   * Shows the previous and next page buttons.
   * @default true
   */
  showControls?: boolean;
}

/**
 * Complete state-controlled pagination.
 */
export const ButtonPagination = ({
  total,
  page,
  onPageChange,
  siblings,
  boundaries,
  showControls = true,
}: ButtonPaginationProps) => {
  const range = getPaginationRange({ total, page, siblings, boundaries });

  return (
    <Pagination>
      <PaginationContent>
        {showControls && page > 1 && (
          <PaginationItemContainer>
            <PaginationPrevious onClick={() => onPageChange(page - 1)} />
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
              <PaginationItem
                onClick={() => onPageChange(rangePage)}
                isActive={rangePage === page}
              >
                {rangePage}
              </PaginationItem>
            </PaginationItemContainer>
          );
        })}
        {showControls && page < total && (
          <PaginationItemContainer>
            <PaginationNext onClick={() => onPageChange(page + 1)} />
          </PaginationItemContainer>
        )}
      </PaginationContent>
    </Pagination>
  );
};
