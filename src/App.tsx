import { useCallback, useState } from "react";
import CatalogHeader from "./components/CatalogHeader";
import CatalogMain from "./components/CatalogMain";
import { useDragAndDrop } from "./hooks/useDragAndDrop";
import { useFavorites } from "./hooks/useFavorites";
import { useItems } from "./hooks/useItems";
import { useSearch } from "./hooks/useSearch";
import { useSort } from "./hooks/useSort";
import type { Item } from "./types/Item";

function App() {
  const { items, isLoading, error } = useItems();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortKey, setSortKey] = useState<"price" | "rating" | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [itemsOrder, setItemsOrder] = useState<Item[]>([]);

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
  });

  const categories = Array.from(new Set(items.map((item) => item.category)));

  const { sortedItems } = useSort({
    items: filteredItems,
    sortKey,
    sortDirection,
  });

  const handleReorder = useCallback((newItems: Item[]) => {
    setItemsOrder(newItems);
  }, []);

  const { handleDragEnd, sensors, collisionDetection } = useDragAndDrop({
    items: sortedItems,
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
        />

        <CatalogMain
          items={sortedItems}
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
        />
      </div>
    </div>
  );
}

export default App;
