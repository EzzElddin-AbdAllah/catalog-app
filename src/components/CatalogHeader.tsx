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
  }: CatalogHeaderProps) => {
    return (
      <header className="mb-8">
        <h1 className="mb-6 text-3xl font-bold text-gray-100">Catalog App</h1>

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
