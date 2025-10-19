import { renderHook } from "@testing-library/react";
import { useSort } from "./useSort";
import type { Item } from "../types/Item";

const sampleItems: Item[] = [
  { id: 1, name: "Item 1", category: "Home", price: 100, rating: 4.5 },
  { id: 2, name: "Item 2", category: "Electronics", price: 50, rating: 3.5 },
  { id: 3, name: "Item 3", category: "Sports", price: 200, rating: 4.0 },
];

describe("useSort", () => {
  it("should return original array when sortKey is null", () => {
    const { result } = renderHook(() =>
      useSort({
        items: sampleItems,
        sortKey: null,
        sortDirection: "asc",
      })
    );

    expect(result.current.sortedItems).toEqual(sampleItems);
  });

  it("should sort by price in ascending order", () => {
    const { result } = renderHook(() =>
      useSort({
        items: sampleItems,
        sortKey: "price",
        sortDirection: "asc",
      })
    );

    const sortedItems = result.current.sortedItems;
    expect(sortedItems[0].price).toBe(50);
    expect(sortedItems[1].price).toBe(100);
    expect(sortedItems[2].price).toBe(200);
  });

  it("should sort by price in descending order", () => {
    const { result } = renderHook(() =>
      useSort({
        items: sampleItems,
        sortKey: "price",
        sortDirection: "desc",
      })
    );

    const sortedItems = result.current.sortedItems;
    expect(sortedItems[0].price).toBe(200);
    expect(sortedItems[1].price).toBe(100);
    expect(sortedItems[2].price).toBe(50);
  });

  it("should sort by rating in ascending order", () => {
    const { result } = renderHook(() =>
      useSort({
        items: sampleItems,
        sortKey: "rating",
        sortDirection: "asc",
      })
    );

    const sortedItems = result.current.sortedItems;
    expect(sortedItems[0].rating).toBe(3.5);
    expect(sortedItems[1].rating).toBe(4.0);
    expect(sortedItems[2].rating).toBe(4.5);
  });

  it("should sort by rating in descending order", () => {
    const { result } = renderHook(() =>
      useSort({
        items: sampleItems,
        sortKey: "rating",
        sortDirection: "desc",
      })
    );

    const sortedItems = result.current.sortedItems;
    expect(sortedItems[0].rating).toBe(4.5);
    expect(sortedItems[1].rating).toBe(4.0);
    expect(sortedItems[2].rating).toBe(3.5);
  });
});
