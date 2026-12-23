//
// This source file is part of the Grove open-source project
//
// SPDX-FileCopyrightText: 2026 Stanford University and the project authors (see CONTRIBUTORS.md)
//
// SPDX-License-Identifier: MIT
//

import { getPaginationRange, paginationDots } from "./paginationRange";

describe("getPaginationRange", () => {
  it("lists every page when they fit", () => {
    expect(getPaginationRange({ total: 7, page: 4 })).toEqual([
      1, 2, 3, 4, 5, 6, 7,
    ]);
    expect(getPaginationRange({ total: 1, page: 1 })).toEqual([1]);
    expect(getPaginationRange({ total: 0, page: 1 })).toEqual([]);
  });

  it("skips the end pages near the start", () => {
    expect(getPaginationRange({ total: 10, page: 1 })).toEqual([
      1,
      2,
      3,
      4,
      5,
      paginationDots,
      10,
    ]);
    expect(getPaginationRange({ total: 10, page: 4 })).toEqual([
      1,
      2,
      3,
      4,
      5,
      paginationDots,
      10,
    ]);
  });

  it("skips the start pages near the end", () => {
    expect(getPaginationRange({ total: 10, page: 10 })).toEqual([
      1,
      paginationDots,
      6,
      7,
      8,
      9,
      10,
    ]);
    expect(getPaginationRange({ total: 10, page: 7 })).toEqual([
      1,
      paginationDots,
      6,
      7,
      8,
      9,
      10,
    ]);
  });

  it("skips pages on both sides in the middle", () => {
    expect(getPaginationRange({ total: 10, page: 5 })).toEqual([
      1,
      paginationDots,
      4,
      5,
      6,
      paginationDots,
      10,
    ]);
  });

  it("applies siblings and boundaries", () => {
    expect(
      getPaginationRange({ total: 20, page: 10, siblings: 2, boundaries: 2 }),
    ).toEqual([1, 2, paginationDots, 8, 9, 10, 11, 12, paginationDots, 19, 20]);
    expect(
      getPaginationRange({ total: 20, page: 1, siblings: 0, boundaries: 2 }),
    ).toEqual([1, 2, 3, 4, paginationDots, 19, 20]);
  });

  it("keeps the same length on every page once pages are skipped", () => {
    const lengths = new Set(
      Array.from(
        { length: 30 },
        (_, index) => getPaginationRange({ total: 30, page: index + 1 }).length,
      ),
    );
    expect([...lengths]).toEqual([7]);
  });
});
