import { memo } from "react";
import CategoryFilter from "./CategoryFilter";
import FavoritesToggle from "./FavoritesToggle";
import SearchBar from "./SearchBar";
import SortControls from "./SortControls";

interface CatalogHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortKey: "price" | "rating" | null;
  sortDirection: "asc" | "desc";
  onSort: (key: "price" | "rating") => void;
  onClearSort: () => void;
  showFavoritesOnly: boolean;
  onToggleFavorites: () => void;
  onOpenSettings: () => void;
}

const CatalogHeader = memo(
  ({
    searchQuery,
    onSearchChange,
    categories,
    selectedCategory,
    onCategoryChange,
    sortKey,
    sortDirection,
    onSort,
    onClearSort,
    showFavoritesOnly,
    onToggleFavorites,
    onOpenSettings,
  }: CatalogHeaderProps) => {
    return (
      <header className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-100">Catalog App</h1>
          <button
            onClick={onOpenSettings}
            className="px-4 py-2 text-gray-200 transition bg-gray-700 rounded-md outline-none hover:bg-gray-600 focus:ring-2 focus:ring-blue-500"
            aria-label="Open settings">
            ⚙️ Settings
          </button>
        </div>

        {/* Search and Filters */}
        <div className="p-4 space-y-4 bg-gray-800 rounded-lg shadow-lg">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="flex-1">
              <SearchBar value={searchQuery} onChange={onSearchChange} />
            </div>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onChange={onCategoryChange}
            />
          </div>

          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <SortControls
              sortKey={sortKey}
              sortDirection={sortDirection}
              onSort={onSort}
              onClear={onClearSort}
            />
            <FavoritesToggle
              showFavoritesOnly={showFavoritesOnly}
              onToggle={onToggleFavorites}
            />
          </div>
        </div>
      </header>
    );
  }
);

CatalogHeader.displayName = "CatalogHeader";

export default CatalogHeader;
