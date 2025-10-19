import type { Item } from "../types/Item";

interface ItemCardProps {
  item: Item;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

const ItemCard = ({ item, isFavorite, onToggleFavorite }: ItemCardProps) => {
  return (
    <div className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-100">{item.name}</h3>
        <button
          onClick={() => onToggleFavorite(item.id)}
          className={`text-2xl hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-blue-500 rounded ${
            isFavorite ? "text-yellow-400" : "text-gray-500"
          }`}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>
      <p className="text-sm text-gray-400 mb-2">{item.category}</p>
      <div className="flex justify-between items-center">
        <span className="text-xl font-medium text-blue-400">
          ${item.price.toFixed(2)}
        </span>
        <div className="flex items-center">
          <span className="text-yellow-400 mr-1">★</span>
          <span className="text-sm text-gray-200">
            {item.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
