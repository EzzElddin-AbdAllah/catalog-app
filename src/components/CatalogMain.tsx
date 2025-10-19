import type {
  CollisionDetection,
  DragEndEvent,
  SensorDescriptor,
  SensorOptions,
} from "@dnd-kit/core";
import { memo } from "react";
import type { Item } from "../types/Item";
import ItemList from "./ItemList";
import Pagination from "./Pagination";

interface CatalogMainProps {
  items: Item[];
  favorites: Set<number>;
  onToggleFavorite: (id: number) => void;
  showFavoritesOnly: boolean;
  onDragEnd?: (event: DragEndEvent) => void;
  sensors?: SensorDescriptor<SensorOptions>[];
  collisionDetection?: CollisionDetection;
  isLoading: boolean;
  isSearching: boolean;
  isCategoryLoading: boolean;
  error: string | null;
  sortKey: "price" | "rating" | null;
  currentPage: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  onPageChange: (page: number) => void;
  onNextPage: () => void;
  onPrevPage: () => void;
  canGoNext: boolean;
  canGoPrev: boolean;
}

const CatalogMain = memo(
  ({
    items,
    favorites,
    onToggleFavorite,
    showFavoritesOnly,
    onDragEnd,
    sensors,
    collisionDetection,
    isLoading,
    isSearching,
    isCategoryLoading,
    error,
    sortKey,
    currentPage,
    totalPages,
    totalItems,
    startIndex,
    endIndex,
    onPageChange,
    onNextPage,
    onPrevPage,
    canGoNext,
    canGoPrev,
  }: CatalogMainProps) => {
    return (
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
          <>
            {/* Drag and Drop Instructions */}
            <div className="p-3 mb-4 border rounded-lg bg-blue-900/20 border-blue-500/30">
              <p className="text-sm text-blue-300">
                {sortKey ? (
                  <>
                    <span className="font-medium">💡 Tip:</span> Drag and drop
                    is disabled when sorting is active. Clear the sort to
                    reorder items by dragging.
                  </>
                ) : (
                  <>
                    <span className="font-medium">💡 Tip:</span> You can drag
                    and drop cards to reorder them. Click and drag any card to
                    move it around!
                  </>
                )}
              </p>
            </div>

            <ItemList
              items={items}
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
              showFavoritesOnly={showFavoritesOnly}
              onDragEnd={onDragEnd}
              sensors={sensors}
              collisionDetection={collisionDetection}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={totalItems}
              startIndex={startIndex}
              endIndex={endIndex}
              onPageChange={onPageChange}
              onNextPage={onNextPage}
              onPrevPage={onPrevPage}
              canGoNext={canGoNext}
              canGoPrev={canGoPrev}
            />
          </>
        )}
      </main>
    );
  }
);

CatalogMain.displayName = "CatalogMain";

export default CatalogMain;
