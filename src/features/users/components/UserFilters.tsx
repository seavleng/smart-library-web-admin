
"use client";

import type { UserFilterValues } from "@/features/users/types";
import { Search, X } from "lucide-react";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

interface UserFiltersProps {
  filters: UserFilterValues;
  onFilterChange: (filters: UserFilterValues) => void;
}

const roleOptions = [
  { label: "All Roles", value: "" },
  { label: "Admin", value: "ADMIN" },
  { label: "Author", value: "AUTHOR" },
  { label: "Reader", value: "READER" },
];

const statusOptions = [
  { label: "All Statuses", value: "" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
  { label: "Suspended", value: "suspended" },
];

export function UserFilters({
  filters,
  onFilterChange,
}: UserFiltersProps) {
  const updateFilter = (
    key: keyof UserFilterValues,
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
      role: "",
      status: "",
    });
  };

  const hasActiveFilters =
    filters.search !== "" ||
    filters.role !== "" ||
    filters.status !== "";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E8E5D9] bg-white p-4 lg:flex-row lg:items-center">
      <div className="w-full flex-1">
        <Input
          placeholder="Search by name or email..."
          value={filters.search}
          onChange={(event) =>
            updateFilter("search", event.target.value)
          }
          leftIcon={<Search size={18} />}
        />
      </div>

      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:w-auto">
        <div className="min-w-[150px]">
          <Select
            aria-label="Filter by role"
            value={filters.role}
            onChange={(event) =>
              updateFilter("role", event.target.value)
            }
            options={roleOptions}
          />
        </div>

        <div className="min-w-[150px]">
          <Select
            aria-label="Filter by status"
            value={filters.status}
            onChange={(event) =>
              updateFilter("status", event.target.value)
            }
            options={statusOptions}
          />
        </div>
      </div>

      {hasActiveFilters && (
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
