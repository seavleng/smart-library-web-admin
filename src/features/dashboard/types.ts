export interface DashboardStats {
  totalBooks: number;
  totalUsers: number;
  totalBorrowings: number;
  overdueBooks: number;
}

export interface RecentActivity {
  id: string;
  title: string;
  description: string;
  createdAt: string;
}

export interface PopularBook {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  borrowCount: number;
}

export interface BorrowingChartData {
  date: string;
  borrowings: number;
  returns: number;
}