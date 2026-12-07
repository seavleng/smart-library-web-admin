"use client";

import { Search, X } from "lucide-react";
import type { NotificationFilterValues } from "../types";

interface NotificationFiltersProps {
  filters: NotificationFilterValues;
  onChange: (filters: NotificationFilterValues) => void;
}

export function NotificationFilters({
  filters,
  onChange,
}: NotificationFiltersProps) {
  const updateFilter = (
    key: keyof NotificationFilterValues,
    value: string
  ) => {
    onChange({
      ...filters,
      [key]: value,
    });
  };

  const clearFilters = () => {
    onChange({
      search: "",
      type: "",
      target: "",
      status: "",
    });
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E8E5D9] bg-white p-4 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A6A092]"
        />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => updateFilter("search", e.target.value)}
          placeholder="Search notifications..."
          className="h-11 w-full rounded-lg border border-[#E8E5D9] bg-white pl-10 pr-4 text-sm text-[#3D382F] outline-none focus:border-[#9FAE77]"
        />
      </div>

      <select
        value={filters.type}
        onChange={(e) => updateFilter("type", e.target.value)}
        className="h-11 rounded-lg border border-[#E8E5D9] bg-white px-3 text-sm text-[#5B4632] outline-none focus:border-[#9FAE77]"
      >
        <option value="">All Types</option>
        <option value="GENERAL">General</option>
        <option value="BOOK_UPDATE">Book Update</option>
        <option value="AUTHOR_UPDATE">Author Update</option>
        <option value="SYSTEM">System</option>
      </select>

      <select
        value={filters.target}
        onChange={(e) => updateFilter("target", e.target.value)}
        className="h-11 rounded-lg border border-[#E8E5D9] bg-white px-3 text-sm text-[#5B4632] outline-none focus:border-[#9FAE77]"
      >
        <option value="">All Targets</option>
        <option value="ALL">All Users</option>
        <option value="READER">Readers</option>
        <option value="AUTHOR">Authors</option>
      </select>

      <select
        value={filters.status}
        onChange={(e) => updateFilter("status", e.target.value)}
        className="h-11 rounded-lg border border-[#E8E5D9] bg-white px-3 text-sm text-[#5B4632] outline-none focus:border-[#9FAE77]"
      >
        <option value="">All Statuses</option>
        <option value="PUBLISHED">Published</option>
        <option value="DRAFT">Draft</option>
      </select>

      <button
        type="button"
        onClick={clearFilters}
        className="flex h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium text-[#817B6F] hover:bg-[#F1F0E8]"
      >
        <X size={16} />
        Clear
      </button>
    </div>
  );
}