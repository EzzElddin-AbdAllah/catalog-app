import { useCallback, useMemo, useState } from "react";
import CatalogHeader from "./components/CatalogHeader";
import CatalogMain from "./components/CatalogMain";
import SettingsModal from "./components/SettingsModal";
import { useDragAndDrop } from "./hooks/useDragAndDrop";
import { useFavorites } from "./hooks/useFavorites";
import { useItems } from "./hooks/useItems";
import { usePagination } from "./hooks/usePagination";
import { useSearch } from "./hooks/useSearch";
import { useSettings } from "./hooks/useSettings";
import { useSort } from "./hooks/useSort";
import type { Item } from "./types/Item";

function App() {
  const { settings, updateSettings } = useSettings();
  const { items, isLoading, error } = useItems({ settings });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortKey, setSortKey] = useState<"price" | "rating" | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [itemsOrder, setItemsOrder] = useState<Item[]>([]);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  const { favorites, toggleFavorite } = useFavorites();

  const currentItems = itemsOrder.length > 0 ? itemsOrder : items;

  const {
    searchQuery,
    setSearchQuery,
    isSearching,
    isCategoryLoading,
    filteredItems,
  } = useSearch({
    items: currentItems,
    selectedCategory,
    settings,
  });

  const categories = Array.from(new Set(items.map((item) => item.category)));

  const { sortedItems } = useSort({
    items: filteredItems,
    sortKey,
    sortDirection,
  });

  const itemsForPagination = useMemo(() => {
    return showFavoritesOnly
      ? sortedItems.filter((item) => favorites.has(item.id))
      : sortedItems;
  }, [sortedItems, showFavoritesOnly, favorites]);

  const {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage,
    nextPage,
    prevPage,
    canGoNext,
    canGoPrev,
    startIndex,
    endIndex,
    totalItems,
  } = usePagination({
    items: itemsForPagination,
    itemsPerPage: 8,
  });

  const handleReorder = useCallback(
    (reorderedPageItems: Item[]) => {
      const pageStartIndex = (currentPage - 1) * 8;

      const filteredDataset = [...itemsForPagination];

      reorderedPageItems.forEach((item, index) => {
        filteredDataset[pageStartIndex + index] = item;
      });

      setItemsOrder(filteredDataset);
    },
    [itemsForPagination, currentPage]
  );

  const { handleDragEnd, sensors, collisionDetection } = useDragAndDrop({
    items: paginatedItems,
    onReorder: handleReorder,
  });

  const handleSort = useCallback(
    (key: "price" | "rating") => {
      if (sortKey === key) {
        setSortDirection(sortDirection === "asc" ? "desc" : "asc");
      } else {
        setSortKey(key);
        setSortDirection("asc");
      }

      setItemsOrder([]);
    },
    [sortKey, sortDirection]
  );

  const handleClearSort = useCallback(() => {
    setSortKey(null);
    setSortDirection("asc");
    setItemsOrder([]);
  }, []);

  const handleToggleFavorites = useCallback(() => {
    setShowFavoritesOnly(!showFavoritesOnly);
  }, [showFavoritesOnly]);

  const handleOpenSettings = useCallback(() => {
    setIsSettingsModalOpen(true);
  }, []);

  const handleCloseSettings = useCallback(() => {
    setIsSettingsModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container px-4 py-8 mx-auto">
        <CatalogHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortKey={sortKey}
          sortDirection={sortDirection}
          onSort={handleSort}
          onClearSort={handleClearSort}
          showFavoritesOnly={showFavoritesOnly}
          onToggleFavorites={handleToggleFavorites}
          onOpenSettings={handleOpenSettings}
        />

        <CatalogMain
          items={paginatedItems}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          showFavoritesOnly={showFavoritesOnly}
          onDragEnd={handleDragEnd}
          sensors={sensors}
          collisionDetection={collisionDetection}
          isLoading={isLoading}
          isSearching={isSearching}
          isCategoryLoading={isCategoryLoading}
          error={error}
          sortKey={sortKey}
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          startIndex={startIndex}
          endIndex={endIndex}
          onPageChange={goToPage}
          onNextPage={nextPage}
          onPrevPage={prevPage}
          canGoNext={canGoNext}
          canGoPrev={canGoPrev}
        />

        <SettingsModal
          isOpen={isSettingsModalOpen}
          onClose={handleCloseSettings}
          settings={settings}
          onSettingsChange={updateSettings}
        />
      </div>
    </div>
  );
}

export default App;
