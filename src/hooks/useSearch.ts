import { useState, useEffect, useMemo } from "react";
import type { Item } from "../types/Item";

interface Settings {
  searchDelayEnabled: boolean;
  categoryDelayEnabled: boolean;
  dataLoadingDelayEnabled: boolean;
}

interface UseSearchProps {
  items: Item[];
  selectedCategory: string;
  settings?: Settings;
}

interface UseSearchReturn {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearching: boolean;
  isCategoryLoading: boolean;
  filteredItems: Item[];
}

export const useSearch = ({
  items,
  selectedCategory,
  settings,
}: UseSearchProps): UseSearchReturn => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [isCategoryLoading, setIsCategoryLoading] = useState(false);
  const [debouncedCategory, setDebouncedCategory] = useState(selectedCategory);

  useEffect(() => {
    if (searchQuery === "") {
      setDebouncedSearchQuery("");
      setIsSearching(false);
      return;
    }

    setIsSearching(true);

    const shouldDelay = settings?.searchDelayEnabled !== false;
    const delay = shouldDelay ? Math.floor(Math.random() * 2000) + 1000 : 0;

    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
      setIsSearching(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [searchQuery, settings?.searchDelayEnabled]);

  useEffect(() => {
    if (selectedCategory === debouncedCategory) {
      return;
    }

    setIsCategoryLoading(true);

    const shouldDelay = settings?.categoryDelayEnabled !== false;
    const delay = shouldDelay ? Math.floor(Math.random() * 2000) + 1000 : 0;

    const timer = setTimeout(() => {
      setDebouncedCategory(selectedCategory);
      setIsCategoryLoading(false);
    }, delay);

    return () => clearTimeout(timer);
  }, [selectedCategory, debouncedCategory, settings?.categoryDelayEnabled]);

  const filteredItems = useMemo(() => {
    return items.filter((item: Item) => {
      const matchesSearch = item.name
        .toLowerCase()
        .includes(debouncedSearchQuery.toLowerCase());

      const matchesCategory =
        debouncedCategory === "All" || item.category === debouncedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [items, debouncedSearchQuery, debouncedCategory]);

  return {
    searchQuery,
    setSearchQuery,
    isSearching,
    isCategoryLoading,
    filteredItems,
  };
};
