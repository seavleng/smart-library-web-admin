
export interface AnalyticsOverviewData {
  totalBooks: number;
  totalUsers: number;
  totalAuthors: number;
  totalBorrowings: number;
}

export interface BorrowingTrend {
  date: string;
  borrowings: number;
  returns: number;
}

export interface PopularBook {
  id: string;
  title: string;
  author: string;
  borrowCount: number;
}

export interface UserAnalytics {
  role: "READER" | "AUTHOR";
  count: number;
  percentage: number;
}

export interface CategoryAnalytics {
  categoryId: string;
  categoryName: string;
  bookCount: number;
  percentage: number;
}
