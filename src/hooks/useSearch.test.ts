import { renderHook, act, waitFor } from "@testing-library/react";
import { useSearch } from "./useSearch";
import type { Item } from "../types/Item";

const sampleItems: Item[] = [
  { id: 1, name: "Aurora Lamp", category: "Home", price: 39.99, rating: 4.4 },
  {
    id: 2,
    name: "Trailblazer Backpack",
    category: "Outdoors",
    price: 69.5,
    rating: 4.7,
  },
  {
    id: 3,
    name: "Breeze Running Shoes",
    category: "Sports",
    price: 89.0,
    rating: 4.2,
  },
  {
    id: 4,
    name: "Nimbus Headphones",
    category: "Electronics",
    price: 129.99,
    rating: 4.6,
  },
  {
    id: 5,
    name: "Sierra Water Bottle",
    category: "Outdoors",
    price: 19.99,
    rating: 4.1,
  },
];

describe("useSearch", () => {
  it("should return all items when no search query and category is All", () => {
    const { result } = renderHook(() =>
      useSearch({
        items: sampleItems,
        selectedCategory: "All",
        settings: {
          searchDelayEnabled: false,
          categoryDelayEnabled: false,
          dataLoadingDelayEnabled: false,
        },
      })
    );

    expect(result.current.filteredItems).toEqual(sampleItems);
  });

  it("should filter items by category", () => {
    const { result } = renderHook(() =>
      useSearch({
        items: sampleItems,
        selectedCategory: "Outdoors",
        settings: {
          searchDelayEnabled: false,
          categoryDelayEnabled: false,
          dataLoadingDelayEnabled: false,
        },
      })
    );

    expect(result.current.filteredItems).toHaveLength(2);
    expect(
      result.current.filteredItems.every((item) => item.category === "Outdoors")
    ).toBe(true);
  });

  it("should return empty array when no items match category", () => {
    const { result } = renderHook(() =>
      useSearch({
        items: sampleItems,
        selectedCategory: "Books",
        settings: {
          searchDelayEnabled: false,
          categoryDelayEnabled: false,
          dataLoadingDelayEnabled: false,
        },
      })
    );

    expect(result.current.filteredItems).toHaveLength(0);
  });

  it("should filter items by search query", async () => {
    const { result } = renderHook(() =>
      useSearch({
        items: sampleItems,
        selectedCategory: "All",
        settings: {
          searchDelayEnabled: false,
          categoryDelayEnabled: false,
          dataLoadingDelayEnabled: false,
        },
      })
    );

    act(() => {
      result.current.setSearchQuery("lamp");
    });

    expect(result.current.searchQuery).toBe("lamp");

    await waitFor(() => {
      expect(result.current.filteredItems).toHaveLength(1);
      expect(result.current.filteredItems[0].name).toBe("Aurora Lamp");
    });
  });

  it("should handle empty search query", () => {
    const { result } = renderHook(() =>
      useSearch({
        items: sampleItems,
        selectedCategory: "All",
        settings: {
          searchDelayEnabled: false,
          categoryDelayEnabled: false,
          dataLoadingDelayEnabled: false,
        },
      })
    );

    act(() => {
      result.current.setSearchQuery("");
    });

    expect(result.current.searchQuery).toBe("");
    expect(result.current.filteredItems).toEqual(sampleItems);
  });
});
