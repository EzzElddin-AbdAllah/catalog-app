import { memo } from "react";

interface SkeletonCardProps {
  className?: string;
}

const SkeletonCard = memo(({ className = "" }: SkeletonCardProps) => {
  return (
    <div
      className={`p-4 bg-gray-800 rounded-lg select-none h-40 flex flex-col animate-pulse ${className}`}>
      {/* Header with title and star button */}
      <div className="flex items-start justify-between flex-shrink-0 mb-2">
        <div className="flex items-start flex-1 gap-2">
          {/* Title skeleton - matches the h3 element */}
          <div className="w-3/4 bg-gray-700 rounded h-7"></div>
        </div>
        {/* Star button skeleton */}
        <div className="flex-shrink-0 w-8 h-8 bg-gray-700 rounded"></div>
      </div>

      {/* Category skeleton - matches the p element */}
      <div className="flex-shrink-0 mb-2">
        <div className="w-1/2 h-4 bg-gray-700 rounded"></div>
      </div>

      {/* Price and rating skeleton - matches the bottom section */}
      <div className="flex items-center justify-between flex-shrink-0 mt-auto">
        {/* Price skeleton */}
        <div className="w-20 h-6 bg-gray-700 rounded"></div>
        {/* Rating skeleton */}
        <div className="flex items-center">
          <div className="w-4 h-4 mr-1 bg-gray-700 rounded"></div>
          <div className="w-8 h-4 bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  );
});

SkeletonCard.displayName = "SkeletonCard";

export default SkeletonCard;
