
"use client";

import { Search, X } from "lucide-react";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

import type { ReviewFilterValues } from "../types";

interface ReviewFiltersProps {
  filters: ReviewFilterValues;
  onFilterChange: (filters: ReviewFilterValues) => void;
}

const statusOptions = [
  { label: "All Statuses", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

const ratingOptions = [
  { label: "All Ratings", value: "" },
  { label: "5 Stars", value: "5" },
  { label: "4 Stars", value: "4" },
  { label: "3 Stars", value: "3" },
  { label: "2 Stars", value: "2" },
  { label: "1 Star", value: "1" },
];

export function ReviewFilters({
  filters,
  onFilterChange,
}: ReviewFiltersProps) {
  const updateFilter = (key: keyof ReviewFilterValues, value: string) => {
    onFilterChange({
      ...filters,
      [key]: value,
    });
  };

  const clearFilters = () => {
    onFilterChange({
      search: "",
      status: "",
      rating: "",
    });
  };

  const hasFilters =
    filters.search !== "" ||
    filters.status !== "" ||
    filters.rating !== "";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E8E5D9] bg-white p-4 lg:flex-row lg:items-center">
      <div className="flex-1">
        <Input
          placeholder="Search reviews by comment..."
          value={filters.search}
          onChange={(event) => updateFilter("search", event.target.value)}
          leftIcon={<Search size={18} />}
        />
      </div>

      <div className="w-full lg:w-44">
        <Select
          value={filters.status}
          onChange={(event) => updateFilter("status", event.target.value)}
          options={statusOptions}
        />
      </div>

      <div className="w-full lg:w-40">
        <Select
          value={filters.rating}
          onChange={(event) => updateFilter("rating", event.target.value)}
          options={ratingOptions}
        />
      </div>

      {hasFilters && (
        <Button
          type="button"
          variant="outline"
          onClick={clearFilters}
          className="shrink-0"
        >
          <X size={16} />
          Clear Filters
        </Button>
      )}
    </div>
  );
}
