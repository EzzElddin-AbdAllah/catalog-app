import { useState } from "react";
import CategoryFilter from "./components/CategoryFilter";
import FavoritesToggle from "./components/FavoritesToggle";
import ItemList from "./components/ItemList";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import { useItems } from "./hooks/useItems";
import { useSearch } from "./hooks/useSearch";
import { useSort } from "./hooks/useSort";

function App() {
  const { items, isLoading, error } = useItems();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortKey, setSortKey] = useState<"price" | "rating" | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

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

  const handleToggleFavorite = (id: number) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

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
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-100 mb-6">Catalog App</h1>

          {/* Search and Filters */}
          <div className="bg-gray-800 rounded-lg shadow-lg p-4 space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <SearchBar value={searchQuery} onChange={setSearchQuery} />
              </div>
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onChange={setSelectedCategory}
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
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
            <div className="bg-red-900/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4">
              <p className="font-medium">Error loading items</p>
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Loading State */}
          {isLoading || isSearching || isCategoryLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="bg-gray-800 rounded-lg p-4 transition animate-pulse"
                >
                  <div className="flex justify-between items-start my-2">
                    <div className="h-7 bg-gray-700 rounded w-3/4"></div>
                    <div className="h-8 w-8 bg-gray-700 rounded"></div>
                  </div>
                  <div className="h-4 bg-gray-700 rounded w-1/2 mb-2"></div>
                  <div className="flex justify-between items-center">
                    <div className="h-6 bg-gray-700 rounded w-20"></div>
                    <div className="flex items-center">
                      <div className="h-4 w-4 bg-gray-700 rounded mr-1"></div>
                      <div className="h-4 bg-gray-700 rounded w-8"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <ItemList
              items={sortedItems}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
