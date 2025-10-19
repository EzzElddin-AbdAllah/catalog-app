import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { memo } from "react";
import type { Item } from "../types/Item";

interface ItemCardProps {
  item: Item;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

const ItemCard = memo(
  ({ item, isFavorite, onToggleFavorite }: ItemCardProps) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: item.id });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className={`p-4 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-grab active:cursor-grabbing select-none h-40 flex flex-col ${
          isDragging ? "" : "transition"
        }`}>
        <div className="flex items-start justify-between flex-shrink-0 mb-2">
          <div className="flex items-start flex-1 gap-2">
            <h3
              className="overflow-hidden text-lg font-semibold text-gray-100"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}>
              {item.name}
            </h3>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(item.id);
            }}
            onMouseDown={(e) => e.stopPropagation()}
            className={`text-2xl hover:scale-110 transition-transform cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 rounded flex-shrink-0 ${
              isFavorite ? "text-yellow-400" : "text-gray-500"
            }`}
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
            aria-pressed={isFavorite}>
            {isFavorite ? "★" : "☆"}
          </button>
        </div>
        <p className="flex-shrink-0 mb-2 text-sm text-gray-400">
          {item.category}
        </p>
        <div className="flex items-center justify-between flex-shrink-0 mt-auto">
          <span className="text-xl font-medium text-blue-400">
            ${item.price.toFixed(2)}
          </span>
          <div className="flex items-center">
            <span className="mr-1 text-yellow-400">★</span>
            <span className="text-sm text-gray-200">
              {item.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    );
  }
);

ItemCard.displayName = "ItemCard";

export default ItemCard;
