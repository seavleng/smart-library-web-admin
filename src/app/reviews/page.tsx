
"use client";

import { useMemo, useState } from "react";
import {
  MessageSquare,
  Clock,
  CheckCircle,
  XCircle,
  Star,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

import {
  ReviewTable,
  ReviewFilters,
  ReviewDetails,
} from "@/features/reviews";

import { mockReviews } from "@/mocks/data/reviews";
import { mockUsers } from "@/mocks/data/users";
import { mockBooks } from "@/mocks/data/books";

import type { Review, ReviewFilterValues } from "@/features/reviews/types";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(mockReviews);

  const [filters, setFilters] = useState<ReviewFilterValues>({
    search: "",
    status: "",
    rating: "",
  });

  const [selectedReview, setSelectedReview] = useState<Review | null>(null);

  const [showDetails, setShowDetails] = useState(false);

  const [notification, setNotification] = useState("");

  const filteredReviews = useMemo(() => {
    return reviews.filter((review) => {
      const user = mockUsers.find((item) => item.id === review.userId);
      const book = mockBooks.find((item) => item.id === review.bookId);

      const search = filters.search.toLowerCase();

      const matchesSearch =
        review.comment.toLowerCase().includes(search) ||
        (user?.name.toLowerCase().includes(search) ?? false) ||
        (book?.title.toLowerCase().includes(search) ?? false);

      const matchesStatus =
        filters.status === "" || review.status === filters.status;

      const matchesRating =
        filters.rating === "" ||
        review.rating.toString() === filters.rating;

      return matchesSearch && matchesStatus && matchesRating;
    });
  }, [reviews, filters]);

  const totalReviews = reviews.length;
  const pendingReviews = reviews.filter(
    (review) => review.status === "pending",
  ).length;
  const approvedReviews = reviews.filter(
    (review) => review.status === "approved",
  ).length;
  const rejectedReviews = reviews.filter(
    (review) => review.status === "rejected",
  ).length;

  const averageRating =
    totalReviews > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          totalReviews
        ).toFixed(1)
      : "0.0";

  const handleView = (review: Review) => {
    setSelectedReview(review);
    setShowDetails(true);
  };

  const handleStatusChange = (
    review: Review,
    status: Review["status"],
  ) => {
    setReviews((currentReviews) =>
      currentReviews.map((item) =>
        item.id === review.id
          ? {
              ...item,
              status,
              updatedAt: new Date().toISOString(),
            }
          : item,
      ),
    );

    setSelectedReview((current) =>
      current?.id === review.id
        ? { ...current, status, updatedAt: new Date().toISOString() }
        : current,
    );

    setNotification(
      `Review ${review.id} has been ${status}.`,
    );
  };

  const stats = [
    {
      label: "Total Reviews",
      value: totalReviews,
      icon: MessageSquare,
      color: "bg-[#E9EDDF] text-[#7D8D5B]",
    },
    {
      label: "Pending",
      value: pendingReviews,
      icon: Clock,
      color: "bg-[#F9F2DF] text-[#C66A26]",
    },
    {
      label: "Approved",
      value: approvedReviews,
      icon: CheckCircle,
      color: "bg-[#E9EDDF] text-[#6F8D62]",
    },
    {
      label: "Rejected",
      value: rejectedReviews,
      icon: XCircle,
      color: "bg-[#F8E9E6] text-[#C66B60]",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <PageHeader
          title="Reviews & Reports"
          description="Manage reader reviews and moderate inappropriate content."
        />

        {notification && (
          <div className="flex items-center justify-between rounded-xl border border-[#E8E5D9] bg-[#F8F7F1] px-4 py-3">
            <p className="text-sm text-[#5B4632]">{notification}</p>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setNotification("")}
            >
              Dismiss
            </Button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#E8E5D9] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#817B6F]">
                      {stat.label}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-[#5B4632]">
                      {stat.value}
                    </h3>
                  </div>

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                  >
                    <Icon size={21} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-[#E8E5D9] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#5B4632]">
              Average Review Rating
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-2xl font-bold text-[#5B4632]">
                {averageRating}
              </span>
              <span className="flex items-center gap-1 text-[#C66A26]">
                <Star size={18} fill="currentColor" />
                <span className="text-xs text-[#817B6F]">
                  out of 5
                </span>
              </span>
            </div>
          </div>

          <Badge variant="info">
            {filteredReviews.length} reviews displayed
          </Badge>
        </div>

        <ReviewFilters
          filters={filters}
          onFilterChange={setFilters}
        />

        <ReviewTable
          reviews={filteredReviews}
          users={mockUsers}
          books={mockBooks}
          onView={handleView}
          onApprove={(review) =>
            handleStatusChange(review, "approved")
          }
          onReject={(review) =>
            handleStatusChange(review, "rejected")
          }
        />
      </div>

      {showDetails && selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#5B4632]">
                Review Details
              </h2>

              <button
                type="button"
                onClick={() => setShowDetails(false)}
                className="rounded-lg px-3 py-2 text-sm text-[#817B6F] hover:bg-[#F1F0E8]"
              >
                Close
              </button>
            </div>

            <ReviewDetails
              review={selectedReview}
              users={mockUsers}
              books={mockBooks}
            />

            {selectedReview.status === "pending" && (
              <div className="mt-6 flex justify-end gap-3 border-t border-[#E8E5D9] pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    handleStatusChange(selectedReview, "rejected");
                  }}
                >
                  Reject
                </Button>

                <Button
                  onClick={() => {
                    handleStatusChange(selectedReview, "approved");
                  }}
                >
                  Approve
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
