"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  BookCheck,
  FileEdit,
  BookMarked,
  Trash2,
  AlertTriangle,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

import {
  BookTable,
  BookFilters,
  BookDetails,
} from "@/features/books";

import type { Book } from "@/types/book";
import type { BookFilterValues } from "@/features/books/types";

import { mockBooks } from "@/mocks/data/books";
import { mockAuthors } from "@/mocks/data/authors";
import { mockCategories } from "@/mocks/data/categories";

type ModalMode = "view" | "delete" | null;

const initialFilters: BookFilterValues = {
  search: "",
  authorId: "",
  categoryId: "",
  publicationStatus: "",
};

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>(mockBooks);
  const [filters, setFilters] = useState<BookFilterValues>(initialFilters);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const search = filters.search.toLowerCase();

      const matchesSearch =
        book.title.toLowerCase().includes(search) ||
        book.isbn.toLowerCase().includes(search);

      const matchesAuthor =
        !filters.authorId || book.authorId === filters.authorId;

      const matchesCategory =
        !filters.categoryId || book.categoryId === filters.categoryId;

      const matchesStatus =
        !filters.publicationStatus ||
        book.publicationStatus === filters.publicationStatus;

      return (
        matchesSearch &&
        matchesAuthor &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [books, filters]);

  const statistics = [
    {
      label: "Total Books",
      value: books.length,
      icon: <BookOpen size={21} />,
      color: "bg-[#E9EDDF] text-[#7D8D5B]",
    },
    {
      label: "Published",
      value: books.filter(
        (book) => book.publicationStatus === "PUBLISHED",
      ).length,
      icon: <BookCheck size={21} />,
      color: "bg-[#E5EEE2] text-[#6F8D62]",
    },
    {
      label: "Drafts",
      value: books.filter(
        (book) => book.publicationStatus === "DRAFT",
      ).length,
      icon: <FileEdit size={21} />,
      color: "bg-[#F9F0DE] text-[#D5A34F]",
    },
    {
      label: "Borrowed",
      value: books.filter((book) => book.status === "borrowed").length,
      icon: <BookMarked size={21} />,
      color: "bg-[#E8EEF1] text-[#7895A6]",
    },
  ];

  const closeModal = () => {
    setModalMode(null);
    setSelectedBook(null);
  };

  const openViewModal = (book: Book) => {
    setSelectedBook(book);
    setModalMode("view");
  };

  const openDeleteModal = (book: Book) => {
    setSelectedBook(book);
    setModalMode("delete");
  };

  const handleDelete = () => {
    if (!selectedBook) return;

    setBooks((previous) =>
      previous.filter((book) => book.id !== selectedBook.id),
    );

    closeModal();
  };

  return (
    <DashboardLayout>
      <div className="w-full space-y-6">
        <PageHeader
          title="Books Management"
          description="View the library collection and remove books when necessary."
        />

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#E8E5D9] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#817B6F]">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold text-[#3D382F]">
                    {stat.value}
                  </p>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <BookFilters
          filters={filters}
          authors={mockAuthors}
          categories={mockCategories}
          onFilterChange={setFilters}
        />

        {/* Books Table */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#5B4632]">
              All Books
            </h3>
            <p className="mt-1 text-sm text-[#817B6F]">
              Showing {filteredBooks.length} of {books.length} books
            </p>
          </div>
        </div>

        <BookTable
          books={filteredBooks}
          authors={mockAuthors}
          categories={mockCategories}
          onView={openViewModal}
          onDelete={openDeleteModal}
        />

        {/* Book Details Modal */}
        <Modal
          isOpen={modalMode === "view" && selectedBook !== null}
          onClose={closeModal}
          title="Book Details"
          description="View complete information about this book."
          size="lg"
        >
          {selectedBook && (
            <BookDetails
              book={selectedBook}
              author={mockAuthors.find(
                (author) => author.id === selectedBook.authorId,
              )}
              category={mockCategories.find(
                (category) => category.id === selectedBook.categoryId,
              )}
              onClose={closeModal}
            />
          )}
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={modalMode === "delete" && selectedBook !== null}
          onClose={closeModal}
          title="Delete Book"
          description="Please confirm before continuing."
          size="sm"
        >
          {selectedBook && (
            <div className="space-y-5">
              <div className="flex items-start gap-3 rounded-xl bg-[#F8E8E5] p-4">
                <AlertTriangle
                  size={22}
                  className="mt-0.5 shrink-0 text-[#C66B60]"
                />

                <div>
                  <p className="font-semibold text-[#5B4632]">
                    Are you sure you want to delete this book?
                  </p>
                  <p className="mt-1 text-sm text-[#817B6F]">
                    <span className="font-semibold text-[#5B4632]">
                      {selectedBook.title}
                    </span>{" "}
                    will be removed from the current demo Books list. The
                    database record and PDF file are not deleted because
                    backend integration is not connected yet.
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                <Button variant="outline" onClick={closeModal}>
                  Cancel
                </Button>

                <Button
                  variant="danger"
                  leftIcon={<Trash2 size={16} />}
                  onClick={handleDelete}
                >
                  Delete Book
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </DashboardLayout>
  );
}
