import type {
  CollisionDetection,
  DragEndEvent,
  SensorDescriptor,
  SensorOptions,
} from "@dnd-kit/core";
import { DndContext } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { useMemo } from "react";
import type { Item } from "../types/Item";
import ItemCard from "./ItemCard";

interface ItemListProps {
  items: Item[];
  favorites: Set<number>;
  onToggleFavorite: (id: number) => void;
  showFavoritesOnly?: boolean;
  onDragEnd?: (event: DragEndEvent) => void;
  sensors?: SensorDescriptor<SensorOptions>[];
  collisionDetection?: CollisionDetection;
}

const ItemList = ({
  items,
  favorites,
  onToggleFavorite,
  showFavoritesOnly = false,
  onDragEnd,
  sensors,
  collisionDetection,
}: ItemListProps) => {
  const displayItems = useMemo(() => {
    return showFavoritesOnly
      ? items.filter((item) => favorites.has(item.id))
      : items;
  }, [items, favorites, showFavoritesOnly]);

  const itemIds = useMemo(() => {
    return displayItems.map((item) => item.id);
  }, [displayItems]);

  if (showFavoritesOnly && displayItems.length === 0) {
    return (
      <div className="p-8 text-center bg-gray-800 rounded-lg">
        <p className="text-lg text-gray-400">
          No favorites yet - click the star to add items to your favorites
        </p>
      </div>
    );
  }

  if (displayItems.length === 0) {
    return (
      <div className="p-8 text-center bg-gray-800 rounded-lg">
        <p className="text-lg text-gray-400">
          No items match your search criteria
        </p>
      </div>
    );
  }

  const gridContent = (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {displayItems.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          isFavorite={favorites.has(item.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );

  if (onDragEnd) {
    return (
      <DndContext
        onDragEnd={onDragEnd}
        sensors={sensors}
        collisionDetection={collisionDetection}>
        <SortableContext items={itemIds} strategy={rectSortingStrategy}>
          {gridContent}
        </SortableContext>
      </DndContext>
    );
  }

  return gridContent;
};

export default ItemList;
