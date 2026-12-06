export interface AnalyticsOverviewData  {
  totalBooks: number;
  totalUsers: number;
  totalBorrowings: number;
  totalRevenue: number;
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