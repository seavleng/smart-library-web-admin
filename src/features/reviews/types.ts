
export type ReviewStatus = "pending" | "approved" | "rejected";

export type ReportStatus = "pending" | "resolved" | "rejected";

export interface Review {
  id: string;
  userId: string;
  bookId: string;
  rating: number;
  comment: string;
  status: ReviewStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewFilterValues {
  search: string;
  status: ReviewStatus | "";
  rating: string;
}

export interface ReviewReport {
  id: string;
  reviewId: string;
  reporterId: string;
  reason: string;
  description: string;
  status: ReportStatus;
  adminNote?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReportFilterValues {
  search: string;
  status: ReportStatus | "";
  reason: string;
}
