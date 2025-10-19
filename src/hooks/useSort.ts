import { useMemo } from "react";
import type { Item } from "../types/Item";

interface UseSortProps {
  items: Item[];
  sortKey: "price" | "rating" | null;
  sortDirection: "asc" | "desc";
}

export const useSort = ({
  items,
  sortKey,
  sortDirection,
}: UseSortProps): { sortedItems: Item[] } => {
  const sortedItems = useMemo(() => {
    if (!sortKey) return items;

    return [...items].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (sortDirection === "asc") {
        return aValue - bValue;
      } else {
        return bValue - aValue;
      }
    });
  }, [items, sortKey, sortDirection]);

  return { sortedItems };
};
