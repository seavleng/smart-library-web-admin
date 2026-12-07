import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";

import {
  AnalyticsOverview,
  BorrowingTrends,
  PopularBooksChart,
  UserAnalyticsChart,
  CategoryAnalyticsChart,
} from "@/features/analytics";

import {
  mockAnalyticsOverview,
  mockBorrowingTrends,
  mockPopularBooks,
  mockUserAnalytics,
  mockCategoryAnalytics,
} from "@/mocks/data/analytics";

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="w-full space-y-6">
        <PageHeader
          title="Analytics & Reports"
          description="Monitor library performance, borrowing activities, users, and book categories."
        />

        <AnalyticsOverview data={mockAnalyticsOverview} />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <BorrowingTrends data={mockBorrowingTrends} />
          <PopularBooksChart data={mockPopularBooks} />
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <UserAnalyticsChart data={mockUserAnalytics} />
          <CategoryAnalyticsChart data={mockCategoryAnalytics} />
        </div>

        <p className="text-xs text-[#A6A092]">
          Note: Analytics currently displays sample data. Real statistics will
          be connected through the backend API later.
        </p>
      </div>
    </DashboardLayout>
  );
}
