import { useState } from "react";
import CategoryFilter from "./components/CategoryFilter";
import FavoritesToggle from "./components/FavoritesToggle";
import ItemList from "./components/ItemList";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import { useItems } from "./hooks/useItems";

type SortKey = "price" | "rating" | null;
type SortDirection = "asc" | "desc";

function App() {
  // Fetch items with custom hook
  const { items, isLoading, error } = useItems();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Extract unique categories from items
  const categories = Array.from(new Set(items.map((item) => item.category)));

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
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
              <p className="text-gray-400 text-lg">Loading items...</p>
            </div>
          ) : (
            <ItemList
              items={items}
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
