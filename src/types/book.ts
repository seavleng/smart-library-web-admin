export interface Book {
  id: string;
  title: string;
  isbn: string;
  description: string;
  coverImage: string;
  authorId: string;
  categoryId: string;
  status: "available" | "borrowed" | "unavailable";
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}