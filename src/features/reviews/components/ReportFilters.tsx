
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
  const updateFilter = (key: keyof ReportFilterValues, value: string) => {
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
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A6A092]"
        />

        <Input
          placeholder="Search report ID or reason..."
          value={filters.search}
          onChange={(event) => updateFilter("search", event.target.value)}
          className="pl-10"
        />
      </div>

      <div className="w-full lg:w-44">
        <Select
          value={filters.status}
          options={statusOptions}
          onChange={(event) => updateFilter("status", event.target.value)}
        />
      </div>

      <div className="w-full lg:w-56">
        <Select
          value={filters.reason}
          options={reasonOptions}
          onChange={(event) => updateFilter("reason", event.target.value)}
        />
      </div>

      {hasFilters && (
        <Button variant="ghost" onClick={clearFilters}>
          <X size={16} />
          Clear
        </Button>
      )}
    </div>
  );
}
