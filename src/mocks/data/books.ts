import type { Book } from "@/types/book";

export const mockBooks: Book[] = [
  {
    id: "BOOK-001",
    title: "Clean Code",
    isbn: "9780132350884",
    description:
      "A practical guide to writing clean, readable, and maintainable code.",
    coverImage: "",
    authorId: "AUT-001",
    categoryId: "CAT-002",
    publicationStatus: "PUBLISHED",
    status: "available",
    publishedAt: "2008-08-01",
    createdAt: "2026-12-01T08:00:00Z",
    updatedAt: "2026-12-01T08:00:00Z",
  },
  {
    id: "BOOK-002",
    title: "The Design of Everyday Things",
    isbn: "9780465050659",
    description:
      "An introduction to the principles of human-centered design.",
    coverImage: "",
    authorId: "AUT-002",
    categoryId: "CAT-001",
    publicationStatus: "PUBLISHED",
    status: "borrowed",
    publishedAt: "2013-11-05",
    createdAt: "2026-12-02T09:00:00Z",
    updatedAt: "2026-12-02T09:00:00Z",
  },
  {
    id: "BOOK-003",
    title: "A Brief History of Time",
    isbn: "9780553380163",
    description:
      "An accessible exploration of the universe and modern cosmology.",
    coverImage: "",
    authorId: "AUT-003",
    categoryId: "CAT-003",
    publicationStatus: "DRAFT",
    status: "available",
    publishedAt: "1988-04-01",
    createdAt: "2026-12-03T10:00:00Z",
    updatedAt: "2026-12-03T10:00:00Z",
  },
  {
    id: "BOOK-004",
    title: "The Art of Architecture",
    isbn: "9780000000004",
    description:
      "An introduction to architectural ideas, spaces, and creative design.",
    coverImage: "",
    authorId: "AUT-004",
    categoryId: "CAT-001",
    publicationStatus: "HIDDEN",
    status: "unavailable",
    publishedAt: "2022-06-15",
    createdAt: "2026-12-04T11:00:00Z",
    updatedAt: "2026-12-04T11:00:00Z",
  },
];