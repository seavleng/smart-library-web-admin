
"use client";

import { Search, X } from "lucide-react";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

import type { ReportFilterValues } from "../types";

interface ReportFiltersProps {
  filters: ReportFilterValues;
  onFilterChange: (filters: ReportFilterValues) => void;
}

const statusOptions = [
  { label: "All Statuses", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Resolved", value: "resolved" },
  { label: "Rejected", value: "rejected" },
];

const reasonOptions = [
  { label: "All Reasons", value: "" },
  { label: "Inappropriate Content", value: "Inappropriate Content" },
  { label: "Spam", value: "Spam" },
  { label: "Harassment", value: "Harassment" },
  { label: "False Information", value: "False Information" },
];

export function ReportFilters({
  filters,
  onFilterChange,
}: ReportFiltersProps) {
  const updateFilter = (
    key: keyof ReportFilterValues,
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
      status: "",
      reason: "",
    });
  };

  const hasFilters =
    filters.search !== "" ||
    filters.status !== "" ||
    filters.reason !== "";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E8E5D9] bg-white p-4 lg:flex-row lg:items-center">
      <div className="flex-1">
        <Input
          placeholder="Search by report ID, reporter or reason..."
          value={filters.search}
          onChange={(event) =>
            updateFilter("search", event.target.value)
          }
          leftIcon={<Search size={18} />}
        />
      </div>

      <div className="w-full lg:w-40">
        <Select
          value={filters.status}
          onChange={(event) =>
            updateFilter("status", event.target.value)
          }
          options={statusOptions}
        />
      </div>

      <div className="w-full lg:w-52">
        <Select
          value={filters.reason}
          onChange={(event) =>
            updateFilter("reason", event.target.value)
          }
          options={reasonOptions}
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
