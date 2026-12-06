export interface Review {
  id: string;
  userId: string;
  bookId: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  updatedAt: string;
}

export interface ReviewFilterValues {
  search: string;
  status: string;
  rating: string;
}