"use client";
import Image from "next/image";
import { Eye, Pencil, Trash2, BookOpen } from "lucide-react";

import type { Book } from "@/types/book";
import type { Author } from "@/types/author";
import type { Category } from "@/types/category";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface BookTableProps {
  books: Book[];
  authors: Author[];
  categories: Category[];
  onView: (book: Book) => void;
  onEdit: (book: Book) => void;
  onDelete: (book: Book) => void;
}

const publicationStatusStyles = {
  PUBLISHED: "success",
  DRAFT: "warning",
  HIDDEN: "danger",
} as const;

export function BookTable({
  books,
  authors,
  categories,
  onView,
  onEdit,
  onDelete,
}: BookTableProps) {
  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-[#E8E5D9] bg-white px-6 py-16 text-center">
        <BookOpen size={40} className="mb-3 text-[#A6A092]" />

        <h3 className="text-base font-semibold text-[#5B4632]">
          No books found
        </h3>

        <p className="mt-1 text-sm text-[#817B6F]">
          Try changing your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#E8E5D9] bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-[#F8F7F1]">
            <tr className="text-xs font-semibold uppercase tracking-wider text-[#817B6F]">
              <th className="px-6 py-4">Book</th>
              <th className="px-6 py-4">ISBN</th>
              <th className="px-6 py-4">Author</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E8E5D9]">
            {books.map((book) => {
              const author = authors.find(
                (item) => item.id === book.authorId,
              );

              const category = categories.find(
                (item) => item.id === book.categoryId,
              );

              return (
                <tr
                  key={book.id}
                  className="transition-colors hover:bg-[#FFFDF8]"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-[#F1F0E8]">
                        {book.coverImage ? (
                          <Image
                            src={book.coverImage}
                            alt={book.title}
                            width={40}
                            height={48}
                            unoptimized
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <BookOpen
                            size={20}
                            className="text-[#9FAE77]"
                          />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="max-w-[220px] truncate text-sm font-semibold text-[#3D382F]">
                          {book.title}
                        </p>

                        {book.subtitle && (
                          <p className="mt-1 max-w-[220px] truncate text-xs text-[#817B6F]">
                            {book.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-[#817B6F]">
                    {book.isbn}
                  </td>

                  <td className="px-6 py-4 text-sm text-[#5B4632]">
                    {author?.name ?? "Unknown Author"}
                  </td>

                  <td className="px-6 py-4 text-sm text-[#5B4632]">
                    {category?.name ?? "Uncategorized"}
                  </td>

                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        publicationStatusStyles[book.publicationStatus]
                      }
                    >
                      {book.publicationStatus}
                    </Badge>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onView(book)}
                        aria-label={`View ${book.title}`}
                      >
                        <Eye size={16} />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(book)}
                        aria-label={`Edit ${book.title}`}
                      >
                        <Pencil size={16} />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(book)}
                        aria-label={`Delete ${book.title}`}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}