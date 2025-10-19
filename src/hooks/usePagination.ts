import { useState, useEffect, useMemo, useCallback } from "react";
import type { Item } from "../types/Item";

interface UsePaginationProps {
  items: Item[];
  itemsPerPage?: number;
  resetOnItemsChange?: boolean;
}

interface UsePaginationReturn {
  currentPage: number;
  totalPages: number;
  paginatedItems: Item[];
  goToPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  canGoNext: boolean;
  canGoPrev: boolean;
  startIndex: number;
  endIndex: number;
  totalItems: number;
}

export const usePagination = ({
  items,
  itemsPerPage = 8,
  resetOnItemsChange = true,
}: UsePaginationProps): UsePaginationReturn => {
  const [currentPage, setCurrentPage] = useState(1);
  const [previousItemsLength, setPreviousItemsLength] = useState(items.length);

  useEffect(() => {
    if (resetOnItemsChange) {
      if (items.length !== previousItemsLength) {
        setCurrentPage(1);
      }
      setPreviousItemsLength(items.length);
    }
  }, [items, resetOnItemsChange, previousItemsLength]);

  const paginationData = useMemo(() => {
    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
    const paginatedItems = items.slice(startIndex, endIndex);

    return {
      totalItems,
      totalPages,
      startIndex,
      endIndex,
      paginatedItems,
    };
  }, [items, currentPage, itemsPerPage]);

  const goToPage = useCallback(
    (page: number) => {
      const { totalPages } = paginationData;
      const validPage = Math.max(1, Math.min(page, totalPages));
      setCurrentPage(validPage);
    },
    [paginationData]
  );

  const nextPage = useCallback(() => {
    const { totalPages } = paginationData;
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  }, [currentPage, paginationData]);

  const prevPage = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  }, [currentPage]);

  const canGoNext = currentPage < paginationData.totalPages;
  const canGoPrev = currentPage > 1;

  return {
    currentPage,
    totalPages: paginationData.totalPages,
    paginatedItems: paginationData.paginatedItems,
    goToPage,
    nextPage,
    prevPage,
    canGoNext,
    canGoPrev,
    startIndex: paginationData.startIndex,
    endIndex: paginationData.endIndex,
    totalItems: paginationData.totalItems,
  };
};
