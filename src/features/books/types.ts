export interface BookFormValues {
  title: string;
  isbn: string;
  description: string;
  authorId: string;
  categoryId: string;
  coverImage: string;
}

export interface BookFilterValues {
  search: string;
  authorId: string;
  categoryId: string;
  status: string;
}