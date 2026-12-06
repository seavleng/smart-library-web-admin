
"use client";

import {
  Eye,
  Pencil,
  Trash2,
  Layers,
} from "lucide-react";

import type { Category } from "@/types/category";

import Button from "@/components/ui/Button";

interface CategoryTableProps {
  categories: Category[];
  bookCounts: Record<string, number>;
  onView: (category: Category) => void;
  onEdit: (category: Category) => void;
  onDelete: (category: Category) => void;
}

export function CategoryTable({
  categories,
  bookCounts,
  onView,
  onEdit,
  onDelete,
}: CategoryTableProps) {
  if (categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#E8E5D9] bg-white px-6 py-16 text-center">
        <Layers size={40} className="mb-3 text-[#A6A092]" />

        <h3 className="text-base font-semibold text-[#5B4632]">
          No categories found
        </h3>

        <p className="mt-1 text-sm text-[#817B6F]">
          Try changing your search or create a new category.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#E8E5D9] bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left">
          <thead className="bg-[#F8F7F1]">
            <tr className="text-xs font-semibold uppercase tracking-wider text-[#817B6F]">
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4">Books</th>
              <th className="px-6 py-4">Created Date</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E8E5D9]">
            {categories.map((category) => (
              <tr
                key={category.id}
                className="transition-colors hover:bg-[#FFFDF8]"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E9EDDF] text-[#7D8D5B]">
                      <Layers size={19} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#3D382F]">
                        {category.name}
                      </p>

                      <p className="mt-1 text-xs text-[#A6A092]">
                        {category.id}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <p className="max-w-[280px] truncate text-sm text-[#817B6F]">
                    {category.description || "No description"}
                  </p>
                </td>

                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-[#F1F0E8] px-3 py-1 text-xs font-semibold text-[#5B4632]">
                    {bookCounts[category.id] ?? 0} Books
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-[#817B6F]">
                  {new Date(category.createdAt).toLocaleDateString()}
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onView(category)}
                      aria-label={`View ${category.name}`}
                    >
                      <Eye size={16} />
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(category)}
                      aria-label={`Edit ${category.name}`}
                    >
                      <Pencil size={16} />
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDelete(category)}
                      aria-label={`Delete ${category.name}`}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
