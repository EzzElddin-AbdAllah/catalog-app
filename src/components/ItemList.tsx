import type { Item } from "../types/Item";
import ItemCard from "./ItemCard";

interface ItemListProps {
  items: Item[];
  favorites: Set<number>;
  onToggleFavorite: (id: number) => void;
}

const ItemList = ({ items, favorites, onToggleFavorite }: ItemListProps) => {
  if (items.length === 0) {
    return (
      <div className="bg-gray-800 p-8 rounded-lg text-center">
        <p className="text-gray-400 text-lg">
          No items match your search criteria
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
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
};

export default ItemList;
