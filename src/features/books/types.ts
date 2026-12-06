import type { BookPublicationStatus } from "@/types/book";

export interface BookFormValues {
  title: string;
  subtitle: string;
  isbn: string;
  description: string;
  authorId: string;
  categoryId: string;
  publisher: string;
  publicationYear: number | "";
  pages: number | "";
  coverImage: string;
  pdfFile: string;
  publicationStatus: BookPublicationStatus;
}

export interface BookFilterValues {
  search: string;
  authorId: string;
  categoryId: string;
  publicationStatus: BookPublicationStatus | "";
}