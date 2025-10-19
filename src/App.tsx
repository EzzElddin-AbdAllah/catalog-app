import { useState } from "react";
import CategoryFilter from "./components/CategoryFilter";
import FavoritesToggle from "./components/FavoritesToggle";
import ItemList from "./components/ItemList";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import { useFavorites } from "./hooks/useFavorites";
import { useItems } from "./hooks/useItems";
import { useSearch } from "./hooks/useSearch";
import { useSort } from "./hooks/useSort";

function App() {
  const { items, isLoading, error } = useItems();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortKey, setSortKey] = useState<"price" | "rating" | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const { favorites, toggleFavorite } = useFavorites();

  const {
    searchQuery,
    setSearchQuery,
    isSearching,
    isCategoryLoading,
    filteredItems,
  } = useSearch({
    items,
    selectedCategory,
  });

  const categories = Array.from(new Set(items.map((item) => item.category)));

  const { sortedItems } = useSort({
    items: filteredItems,
    sortKey,
    sortDirection,
  });

  const handleSort = (key: "price" | "rating") => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const handleClearSort = () => {
    setSortKey(null);
    setSortDirection("asc");
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="container px-4 py-8 mx-auto">
        <header className="mb-8">
          <h1 className="mb-6 text-3xl font-bold text-gray-100">Catalog App</h1>

          {/* Search and Filters */}
          <div className="p-4 space-y-4 bg-gray-800 rounded-lg shadow-lg">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="flex-1">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onChange={setSelectedCategory}
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <SortControls
                sortKey={sortKey}
                sortDirection={sortDirection}
                onSort={handleSort}
                onClear={handleClearSort}
              />
              <FavoritesToggle
                showFavoritesOnly={showFavoritesOnly}
                onToggle={() => setShowFavoritesOnly(!showFavoritesOnly)}
              />
            </div>
          </div>
        </header>

        {/* Items Grid */}
        <main>
          {/* Error State */}
          {error && (
            <div className="px-4 py-3 mb-4 text-red-400 border border-red-500 rounded-lg bg-red-900/20">
              <p className="font-medium">Error loading items</p>
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Loading State */}
          {isLoading || isSearching || isCategoryLoading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="p-4 transition bg-gray-800 rounded-lg animate-pulse">
                  <div className="flex items-start justify-between my-2">
                    <div className="w-3/4 bg-gray-700 rounded h-7"></div>
                    <div className="w-8 h-8 bg-gray-700 rounded"></div>
                  </div>
                  <div className="w-1/2 h-4 mb-2 bg-gray-700 rounded"></div>
                  <div className="flex items-center justify-between">
                    <div className="w-20 h-6 bg-gray-700 rounded"></div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 mr-1 bg-gray-700 rounded"></div>
                      <div className="w-8 h-4 bg-gray-700 rounded"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <ItemList
              items={sortedItems}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              showFavoritesOnly={showFavoritesOnly}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
