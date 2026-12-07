"use client";

import type { AuthorFilterValues } from "@/features/authors/types";
import { Search, X } from "lucide-react";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface AuthorFiltersProps {
  filters: AuthorFilterValues;
  onFilterChange: (filters: AuthorFilterValues) => void;
}


export function AuthorFilters({
  filters,
  onFilterChange,
}: AuthorFiltersProps) {
  const updateSearch = (value: string) => {
    onFilterChange({ ...filters, search: value });
  };

  const clearFilters = () => {
    onFilterChange({ search: "" });
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E8E5D9] bg-white p-4 sm:flex-row sm:items-center">
      <div className="w-full flex-1">
        <Input
          placeholder="Search by author name or email..."
          value={filters.search}
          onChange={(event) => updateSearch(event.target.value)}
          leftIcon={<Search size={18} />}
        />
      </div>

      {filters.search !== "" && (
        <Button
          variant="ghost"
          size="md"
          leftIcon={<X size={16} />}
          onClick={clearFilters}
          className="shrink-0"
        >
          Clear Search
        </Button>
      )}
    </div>
  );
}
