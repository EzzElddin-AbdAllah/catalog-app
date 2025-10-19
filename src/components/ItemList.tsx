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
  const itemIds = useMemo(() => {
    return items.map((item) => item.id);
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="p-8 text-center bg-gray-800 rounded-lg">
        <p className="text-lg text-gray-400">
          {showFavoritesOnly
            ? "No favorites yet - click the star to add items to your favorites"
            : "No items match your search criteria"}
        </p>
      </div>
    );
  }

  const gridContent = (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 min-h-[320px]">
      {items.map((item) => (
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
