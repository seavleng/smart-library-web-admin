
"use client";

import { useMemo, useState } from "react";
import {
  BookOpen,
  BookCheck,
  FileEdit,
  BookMarked,
  Plus,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

import {
  BookTable,
  BookFilters,
  BookForm,
  BookDetails,
} from "@/features/books";

import type { Book } from "@/types/book";
import type { BookFormValues, BookFilterValues } from "@/features/books/types";

import { mockBooks } from "@/mocks/data/books";
import { mockAuthors } from "@/mocks/data/authors";
import { mockCategories } from "@/mocks/data/categories";

type ModalMode = "create" | "edit" | "view" | "delete" | null;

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
      value: books.filter((book) => book.publicationStatus === "PUBLISHED").length,
      icon: <BookCheck size={21} />,
      color: "bg-[#E5EEE2] text-[#6F8D62]",
    },
    {
      label: "Drafts",
      value: books.filter((book) => book.publicationStatus === "DRAFT").length,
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

  const openCreateModal = () => {
    setSelectedBook(null);
    setModalMode("create");
  };

  const openEditModal = (book: Book) => {
    setSelectedBook(book);
    setModalMode("edit");
  };

  const openViewModal = (book: Book) => {
    setSelectedBook(book);
    setModalMode("view");
  };

  const openDeleteModal = (book: Book) => {
    setSelectedBook(book);
    setModalMode("delete");
  };

  const handleSubmit = (values: BookFormValues) => {
    const now = new Date().toISOString();

    if (modalMode === "edit" && selectedBook) {
      setBooks((previous) =>
        previous.map((book) =>
          book.id === selectedBook.id
            ? {
                ...book,
                ...values,
                publicationYear:
                  values.publicationYear === "" ? undefined : values.publicationYear,
                pages: values.pages === "" ? undefined : values.pages,
                updatedAt: now,
              }
            : book,
        ),
      );
    } else {
      const newBook: Book = {
        id: `BOOK-${Date.now()}`,
        ...values,
        publicationYear:
          values.publicationYear === "" ? undefined : values.publicationYear,
        pages: values.pages === "" ? undefined : values.pages,
        status: "available",
        publishedAt: values.publicationStatus === "PUBLISHED" ? now : "",
        createdAt: now,
        updatedAt: now,
      };

      setBooks((previous) => [newBook, ...previous]);
    }

    closeModal();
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
          description="Manage your library collection, book information, and publication status."
          action={
            <Button
              leftIcon={<Plus size={18} />}
              onClick={openCreateModal}
            >
              Add Book
            </Button>
          }
        />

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

        <BookFilters
          filters={filters}
          authors={mockAuthors}
          categories={mockCategories}
          onFilterChange={setFilters}
        />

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
          onEdit={openEditModal}
          onDelete={openDeleteModal}
        />

        <Modal
          isOpen={modalMode === "create" || modalMode === "edit"}
          onClose={closeModal}
          title={modalMode === "edit" ? "Edit Book" : "Add New Book"}
          description="Provide the book information below."
          size="xl"
        >
          <BookForm
            key={`${modalMode}-${selectedBook?.id ?? "new"}`}
            authors={mockAuthors}
            categories={mockCategories}
            initialData={selectedBook ?? undefined}
            onSubmit={handleSubmit}
            onCancel={closeModal}
          />
        </Modal>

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
              onEdit={openEditModal}
            />
          )}
        </Modal>

        <Modal
          isOpen={modalMode === "delete" && selectedBook !== null}
          onClose={closeModal}
          title="Delete Book"
          description="Are you sure you want to delete this book?"
          size="sm"
        >
          {selectedBook && (
            <div className="space-y-5">
              <p className="text-sm text-[#817B6F]">
                You are about to delete{" "}
                <span className="font-semibold text-[#5B4632]">
                  {selectedBook.title}
                </span>
                . This action cannot be undone.
              </p>

              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={closeModal}>
                  Cancel
                </Button>

                <Button variant="danger" onClick={handleDelete}>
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
