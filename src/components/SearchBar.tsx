interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <div className="w-full relative">
      <label htmlFor="search" className="sr-only">
        Search items by name
      </label>
      <input
        id="search"
        type="text"
        placeholder="Search items..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 pr-10 bg-gray-700 text-gray-100 placeholder-gray-400 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
        aria-label="Search items by name"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
