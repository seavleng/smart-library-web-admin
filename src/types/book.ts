export type BookPublicationStatus =
  | "PUBLISHED"
  | "DRAFT"
  | "HIDDEN";

export type BookAvailabilityStatus =
  | "available"
  | "borrowed"
  | "unavailable";

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  isbn: string;
  description: string;

  authorId: string;
  categoryId: string;

  publisher?: string;
  publicationYear?: number;
  pages?: number;

  coverImage: string;
  pdfFile?: string;

  publicationStatus: BookPublicationStatus;
  status: BookAvailabilityStatus;

  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}