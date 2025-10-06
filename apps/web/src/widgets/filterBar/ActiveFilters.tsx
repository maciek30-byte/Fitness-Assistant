import React from "react";
import { X } from "lucide-react";

import { FilterOptions, SortOptions } from "../types";

interface ActiveFiltersProps {
  categoryFilter: FilterOptions | "none";
  sortBy: SortOptions | "none";
  onClearCategory: () => void;
  onClearSort: () => void;
}

const ActiveFilters: React.FC<ActiveFiltersProps> = ({ categoryFilter, sortBy, onClearCategory, onClearSort }) => {
  const hasActiveFilters = categoryFilter !== "none" || sortBy !== "none";

  if (!hasActiveFilters) {
    return null;
  }

  return (
    <div className="mt-4 pt-4 border-t border-[#E5E5E5]">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm text-[#666666] font-medium">Active filters:</span>

        {categoryFilter !== "none" && (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#4A7C59]/10 text-[#4A7C59] rounded-full text-sm font-medium">
            Category: {categoryFilter.replace("-", " ")}
            <button onClick={onClearCategory} className="ml-1 hover:bg-[#4A7C59]/20 rounded-full p-0.5 transition-colors">
              <X size={12} />
            </button>
          </span>
        )}

        {sortBy !== "EXPIRATION" && (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#87CEEB]/10 text-[#87CEEB] rounded-full text-sm font-medium">
            Sort: {sortBy}
            <button onClick={onClearSort} className="ml-1 hover:bg-[#87CEEB]/20 rounded-full p-0.5 transition-colors">
              <X size={12} />
            </button>
          </span>
        )}
      </div>
    </div>
  );
};

export { ActiveFilters };
