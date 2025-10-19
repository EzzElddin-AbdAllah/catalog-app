interface FavoritesToggleProps {
  showFavoritesOnly: boolean;
  onToggle: () => void;
}

const FavoritesToggle = ({
  showFavoritesOnly,
  onToggle,
}: FavoritesToggleProps) => {
  return (
    <button
      onClick={onToggle}
      className={`px-4 py-2 rounded-md transition focus:ring-2 focus:ring-blue-500 outline-none ${
        showFavoritesOnly
          ? "bg-indigo-600 text-white"
          : "bg-gray-700 text-gray-200 hover:bg-gray-600"
      }`}
      aria-label="Show favorites only"
      aria-pressed={showFavoritesOnly}
    >
      Show Favorites Only
    </button>
  );
};

export default FavoritesToggle;
