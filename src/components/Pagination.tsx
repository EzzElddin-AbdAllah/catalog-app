import { memo } from "react";

interface PaginationProps {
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

const Pagination = memo(
  ({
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
  }: PaginationProps) => {
    const isDisabled = totalPages <= 1;

    const getPageNumbers = () => {
      const pages: (number | string)[] = [];
      const maxVisiblePages = 5;

      if (totalPages <= maxVisiblePages) {
        for (let i = 1; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);

        const start = Math.max(2, currentPage - 1);
        const end = Math.min(totalPages - 1, currentPage + 1);

        if (start > 2) {
          pages.push("...");
        }

        for (let i = start; i <= end; i++) {
          pages.push(i);
        }

        if (end < totalPages - 1) {
          pages.push("...");
        }

        pages.push(totalPages);
      }

      return pages;
    };

    const pageNumbers = getPageNumbers();

    const handleKeyDown = (event: React.KeyboardEvent, page: number) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onPageChange(page);
      }
    };

    return (
      <nav
        className="flex flex-col items-center gap-4 mt-8"
        aria-label="Pagination navigation"
        role="navigation">
        {/* Pagination Info */}
        <div
          className={`text-sm ${
            isDisabled ? "text-gray-500" : "text-gray-400"
          }`}>
          {isDisabled
            ? `Showing ${totalItems} item${totalItems !== 1 ? "s" : ""}`
            : `Showing ${startIndex + 1}-${endIndex} of ${totalItems} items`}
        </div>

        {/* Pagination Controls */}
        <div className="flex items-center gap-2">
          {/* Previous Button */}
          <button
            onClick={onPrevPage}
            disabled={!canGoPrev || isDisabled}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[44px] min-h-[44px] ${
              canGoPrev && !isDisabled
                ? "bg-gray-700 text-gray-100 hover:bg-gray-600"
                : "bg-gray-800 text-gray-500 cursor-not-allowed"
            }`}
            aria-label="Go to previous page"
            aria-disabled={!canGoPrev || isDisabled}>
            Previous
          </button>

          {/* Page Numbers */}
          <div className="flex items-center gap-1">
            {pageNumbers.map((page, index) => {
              if (page === "...") {
                return (
                  <span
                    key={`ellipsis-${index}`}
                    className="px-2 py-2 text-gray-400"
                    aria-hidden="true">
                    ...
                  </span>
                );
              }

              const pageNum = page as number;
              const isCurrentPage = pageNum === currentPage;

              return (
                <button
                  key={pageNum}
                  onClick={() => !isDisabled && onPageChange(pageNum)}
                  onKeyDown={(e) => !isDisabled && handleKeyDown(e, pageNum)}
                  disabled={isDisabled}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[44px] min-h-[44px] ${
                    isDisabled
                      ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                      : isCurrentPage
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-100 hover:bg-gray-600"
                  }`}
                  aria-label={`Go to page ${pageNum}`}
                  aria-current={isCurrentPage ? "page" : undefined}
                  aria-disabled={isDisabled}
                  tabIndex={isDisabled ? -1 : 0}>
                  {pageNum}
                </button>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            onClick={onNextPage}
            disabled={!canGoNext || isDisabled}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[44px] min-h-[44px] ${
              canGoNext && !isDisabled
                ? "bg-gray-700 text-gray-100 hover:bg-gray-600"
                : "bg-gray-800 text-gray-500 cursor-not-allowed"
            }`}
            aria-label="Go to next page"
            aria-disabled={!canGoNext || isDisabled}>
            Next
          </button>
        </div>

        {/* Screen Reader Only - Page Status */}
        <div className="sr-only" aria-live="polite">
          {isDisabled
            ? `All ${totalItems} item${totalItems !== 1 ? "s" : ""} displayed`
            : `Page ${currentPage} of ${totalPages}`}
        </div>
      </nav>
    );
  }
);

Pagination.displayName = "Pagination";

export default Pagination;
