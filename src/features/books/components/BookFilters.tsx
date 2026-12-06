"use client";

import { Search, X } from "lucide-react";

import type { Author } from "@/types/author";
import type { Category } from "@/types/category";
import type { BookFilterValues } from "../types";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

interface BookFiltersProps {
  filters: BookFilterValues;
  authors: Author[];
  categories: Category[];
  onFilterChange: (filters: BookFilterValues) => void;
}

export function BookFilters({
  filters,
  authors,
  categories,
  onFilterChange,
}: BookFiltersProps) {
  const updateFilter = (
    key: keyof BookFilterValues,
    value: string,
  ) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  const clearFilters = () => {
    onFilterChange({
      search: "",
      authorId: "",
      categoryId: "",
      publicationStatus: "",
    });
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== "",
  );

  const authorOptions = authors.map((author) => ({
    label: author.name,
    value: author.id,
  }));

  const categoryOptions = categories.map((category) => ({
    label: category.name,
    value: category.id,
  }));

  const statusOptions = [
    { label: "Published", value: "PUBLISHED" },
    { label: "Draft", value: "DRAFT" },
    { label: "Hidden", value: "HIDDEN" },
  ];

  return (
    <div className="rounded-xl border border-[#E8E5D9] bg-white p-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-[#A6A092]"
          />

          <Input
            placeholder="Search title or ISBN..."
            value={filters.search}
            onChange={(event) =>
              updateFilter("search", event.target.value)
            }
            className="pl-10"
          />
        </div>

        <Select
          value={filters.authorId}
          onChange={(event) =>
            updateFilter("authorId", event.target.value)
          }
          options={authorOptions}
          placeholder="All Authors"
        />

        <Select
          value={filters.categoryId}
          onChange={(event) =>
            updateFilter("categoryId", event.target.value)
          }
          options={categoryOptions}
          placeholder="All Categories"
        />

        <Select
          value={filters.publicationStatus}
          onChange={(event) =>
            updateFilter(
              "publicationStatus",
              event.target.value,
            )
          }
          options={statusOptions}
          placeholder="All Statuses"
        />
      </div>

      {hasActiveFilters && (
        <div className="mt-3 flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
          >
            <X size={15} />
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}