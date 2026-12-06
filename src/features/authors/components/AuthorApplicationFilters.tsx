"use client";

import { Search, X } from "lucide-react";

import type { AuthorApplicationStatus } from "@/features/authors/author-application.types";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

export interface AuthorApplicationFilterValues {
  search: string;
  status: AuthorApplicationStatus | "";
}

interface AuthorApplicationFiltersProps {
  filters: AuthorApplicationFilterValues;
  onFilterChange: (filters: AuthorApplicationFilterValues) => void;
}

const statusOptions = [
  { label: "All Statuses", value: "" },
  { label: "Pending", value: "PENDING" },
  { label: "Approved", value: "APPROVED" },
  { label: "Rejected", value: "REJECTED" },
];

export function AuthorApplicationFilters({
  filters,
  onFilterChange,
}: AuthorApplicationFiltersProps) {
  const updateSearch = (value: string) => {
    onFilterChange({ ...filters, search: value });
  };

  const updateStatus = (value: string) => {
    onFilterChange({
      ...filters,
      status: value as AuthorApplicationStatus | "",
    });
  };

  const clearFilters = () => {
    onFilterChange({ search: "", status: "" });
  };

  const hasFilters = filters.search !== "" || filters.status !== "";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E8E5D9] bg-white p-4 md:flex-row md:items-center">
      <div className="w-full flex-1">
        <Input
          placeholder="Search by applicant name or email..."
          value={filters.search}
          onChange={(event) => updateSearch(event.target.value)}
          leftIcon={<Search size={18} />}
        />
      </div>

      <div className="w-full md:w-48">
        <Select
          value={filters.status}
          onChange={(event) => updateStatus(event.target.value)}
          options={statusOptions}
        />
      </div>

      {hasFilters && (
        <Button
          variant="ghost"
          size="md"
          leftIcon={<X size={16} />}
          onClick={clearFilters}
          className="shrink-0"
        >
          Clear Filters
        </Button>
      )}
    </div>
  );
}