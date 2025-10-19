import { memo } from "react";

type SortKey = "price" | "rating" | null;
type SortDirection = "asc" | "desc";

interface SortControlsProps {
  sortKey: SortKey;
  sortDirection: SortDirection;
  onSort: (key: "price" | "rating") => void;
  onClear: () => void;
}

const SortControls = memo(
  ({ sortKey, sortDirection, onSort, onClear }: SortControlsProps) => {
    const getButtonClass = (key: "price" | "rating") => {
      const baseClass =
        "px-4 py-2 rounded-md transition focus:ring-2 focus:ring-blue-500 outline-none";
      const activeClass = "bg-blue-600 text-white";
      const inactiveClass = "bg-gray-700 text-gray-200 hover:bg-gray-600";

      return `${baseClass} ${sortKey === key ? activeClass : inactiveClass}`;
    };

    const getDirectionIndicator = (key: "price" | "rating") => {
      if (sortKey !== key) return "";
      return sortDirection === "asc" ? " ↑" : " ↓";
    };

    return (
      <div className="flex gap-2">
        <button
          onClick={() => onSort("price")}
          className={getButtonClass("price")}
          aria-label={`Sort by price ${
            sortKey === "price"
              ? sortDirection === "asc"
                ? "ascending"
                : "descending"
              : ""
          }`}
          aria-pressed={sortKey === "price"}>
          Price{getDirectionIndicator("price")}
        </button>
        <button
          onClick={() => onSort("rating")}
          className={getButtonClass("rating")}
          aria-label={`Sort by rating ${
            sortKey === "rating"
              ? sortDirection === "asc"
                ? "ascending"
                : "descending"
              : ""
          }`}
          aria-pressed={sortKey === "rating"}>
          Rating{getDirectionIndicator("rating")}
        </button>
        {sortKey && (
          <button
            onClick={onClear}
            className="px-4 py-2 text-gray-400 transition bg-gray-700 rounded-md outline-none hover:text-gray-200 hover:bg-gray-600 focus:ring-2 focus:ring-blue-500"
            aria-label="Clear sorting">
            Clear
          </button>
        )}
      </div>
    );
  }
);

SortControls.displayName = "SortControls";

export default SortControls;
