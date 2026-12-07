
import type {
  AnalyticsOverviewData,
  BorrowingTrend,
  PopularBook,
  UserAnalytics,
  CategoryAnalytics,
} from "@/features/analytics/types";

export const mockAnalyticsOverview: AnalyticsOverviewData = {
  totalBooks: 2450,
  totalUsers: 1840,
  totalAuthors: 128,
  totalBorrowings: 3560,
};

export const mockBorrowingTrends: BorrowingTrend[] = [
  { date: "Jan", borrowings: 120, returns: 85 },
  { date: "Feb", borrowings: 150, returns: 110 },
  { date: "Mar", borrowings: 135, returns: 125 },
  { date: "Apr", borrowings: 180, returns: 140 },
  { date: "May", borrowings: 165, returns: 150 },
  { date: "Jun", borrowings: 210, returns: 175 },
  { date: "Jul", borrowings: 195, returns: 180 },
  { date: "Aug", borrowings: 240, returns: 200 },
  { date: "Sep", borrowings: 220, returns: 205 },
  { date: "Oct", borrowings: 275, returns: 230 },
  { date: "Nov", borrowings: 250, returns: 240 },
  { date: "Dec", borrowings: 300, returns: 260 },
];

export const mockPopularBooks: PopularBook[] = [
  {
    id: "BOOK-001",
    title: "Clean Code",
    author: "Robert C. Martin",
    borrowCount: 245,
  },
  {
    id: "BOOK-002",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    borrowCount: 198,
  },
  {
    id: "BOOK-003",
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    borrowCount: 176,
  },
  {
    id: "BOOK-004",
    title: "The Art of Architecture",
    author: "William Morris",
    borrowCount: 154,
  },
  {
    id: "BOOK-005",
    title: "The Natural World",
    author: "David Attenborough",
    borrowCount: 132,
  },
];

export const mockUserAnalytics: UserAnalytics[] = [
  {
    role: "READER",
    count: 1712,
    percentage: 93,
  },
  {
    role: "AUTHOR",
    count: 128,
    percentage: 7,
  },
];

export const mockCategoryAnalytics: CategoryAnalytics[] = [
  {
    categoryId: "CAT-001",
    categoryName: "Architecture & Design",
    bookCount: 420,
    percentage: 17.1,
  },
  {
    categoryId: "CAT-002",
    categoryName: "Computer Science",
    bookCount: 680,
    percentage: 27.8,
  },
  {
    categoryId: "CAT-003",
    categoryName: "Acoustics & Science",
    bookCount: 350,
    percentage: 14.3,
  },
  {
    categoryId: "CAT-004",
    categoryName: "Natural History",
    bookCount: 390,
    percentage: 15.9,
  },
  {
    categoryId: "CAT-005",
    categoryName: "Urban History",
    bookCount: 310,
    percentage: 12.7,
  },
  {
    categoryId: "CAT-006",
    categoryName: "Literary Fiction",
    bookCount: 300,
    percentage: 12.2,
  },
];
