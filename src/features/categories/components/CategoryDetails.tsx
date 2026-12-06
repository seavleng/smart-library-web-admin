
"use client";

import { BookOpen, CalendarDays, Pencil, Tag } from "lucide-react";

import type { Category } from "@/types/category";
import type { Book } from "@/types/book";

import Button from "@/components/ui/Button";

interface CategoryDetailsProps {
  category: Category;
  books: Book[];
  onEdit: (category: Category) => void;
  onClose: () => void;
}

export function CategoryDetails({
  category,
  books,
  onEdit,
  onClose,
}: CategoryDetailsProps) {
  const categoryBooks = books.filter(
    (book) => book.categoryId === category.id,
  );

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-[#F8F7F1] p-5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E9EDDF] text-[#7D8D5B]">
            <Tag size={24} />
          </div>

          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-[#3D382F]">
              {category.name}
            </h3>

            <p className="mt-1 text-sm text-[#A6A092]">
              {category.id}
            </p>

            <p className="mt-3 text-sm leading-6 text-[#817B6F]">
              {category.description || "No description available."}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#E8E5D9] p-4">
          <div className="flex items-center gap-2 text-[#817B6F]">
            <BookOpen size={18} />
            <span className="text-sm">Total Books</span>
          </div>

          <p className="mt-2 text-2xl font-semibold text-[#5B4632]">
            {categoryBooks.length}
          </p>
        </div>

        <div className="rounded-xl border border-[#E8E5D9] p-4">
          <div className="flex items-center gap-2 text-[#817B6F]">
            <CalendarDays size={18} />
            <span className="text-sm">Created Date</span>
          </div>

          <p className="mt-2 text-sm font-semibold text-[#5B4632]">
            {formatDate(category.createdAt)}
          </p>
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-[#3D382F]">
          Books in this Category
        </h4>

        {categoryBooks.length > 0 ? (
          <div className="divide-y divide-[#E8E5D9] rounded-xl border border-[#E8E5D9]">
            {categoryBooks.map((book) => (
              <div
                key={book.id}
                className="flex items-center justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#3D382F]">
                    {book.title}
                  </p>

                  <p className="mt-1 text-xs text-[#A6A092]">
                    {book.id}
                  </p>
                </div>

                <span className="shrink-0 rounded-full bg-[#E9EDDF] px-3 py-1 text-xs font-medium text-[#5B4632]">
                  {book.publicationStatus}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#D6D2B0] px-4 py-8 text-center">
            <BookOpen
              size={28}
              className="mx-auto mb-2 text-[#A6A092]"
            />

            <p className="text-sm text-[#817B6F]">
              No books assigned to this category yet.
            </p>
          </div>
        )}
      </div>

      <div className="flex justify-end gap-3 border-t border-[#E8E5D9] pt-4">
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>

        <Button
          variant="primary"
          leftIcon={<Pencil size={16} />}
          onClick={() => onEdit(category)}
        >
          Edit Category
        </Button>
      </div>
    </div>
  );
}
