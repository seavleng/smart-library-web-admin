
"use client";

import { useState } from "react";
import { MoreHorizontal, Eye, Check, X } from "lucide-react";

import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";

import type { Review } from "../types";
import type { User, Book } from "@/types";

interface ReviewTableProps {
  reviews: Review[];
  users: User[];
  books: Book[];
  onView: (review: Review) => void;
  onApprove: (review: Review) => void;
  onReject: (review: Review) => void;
}

export function ReviewTable({
  reviews,
  users,
  books,
  onView,
  onApprove,
  onReject,
}: ReviewTableProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  if (reviews.length === 0) {
    return (
      <EmptyState
        title="No reviews found"
        description="Try changing your search or filters."
      />
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-[#E8E5D9] bg-white">
      <table className="w-full min-w-[950px] text-left text-sm">
        <thead className="bg-[#F8F7F1] text-xs uppercase tracking-wider text-[#817B6F]">
          <tr>
            <th className="px-5 py-4 font-semibold">Reviewer</th>
            <th className="px-5 py-4 font-semibold">Book</th>
            <th className="px-5 py-4 font-semibold">Rating</th>
            <th className="px-5 py-4 font-semibold">Comment</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#E8E5D9]">
          {reviews.map((review) => {
            const user = users.find((item) => item.id === review.userId);
            const book = books.find((item) => item.id === review.bookId);

            return (
              <tr key={review.id} className="transition-colors hover:bg-[#F8F7F1]">
                <td className="px-5 py-4">
                  <p className="font-medium text-[#5B4632]">
                    {user?.name ?? "Unknown User"}
                  </p>
                  <p className="text-xs text-[#817B6F]">
                    {user?.email ?? review.userId}
                  </p>
                </td>

                <td className="px-5 py-4 font-medium text-[#5B4632]">
                  {book?.title ?? "Unknown Book"}
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-1 text-[#C66A26]">
                    {"★".repeat(review.rating)}
                    <span className="ml-1 text-xs text-[#817B6F]">
                      ({review.rating}/5)
                    </span>
                  </div>
                </td>

                <td className="max-w-[260px] px-5 py-4 text-[#817B6F]">
                  <p className="line-clamp-2">{review.comment}</p>
                </td>

                <td className="px-5 py-4">
                  <Badge
                    variant={
                      review.status === "approved"
                        ? "success"
                        : review.status === "rejected"
                          ? "danger"
                          : "warning"
                    }
                  >
                    {review.status.charAt(0).toUpperCase() +
                      review.status.slice(1)}
                  </Badge>
                </td>

                <td className="px-5 py-4">
                  <div className="relative flex justify-end">
                    <button
                      type="button"
                      aria-label={`Actions for ${review.id}`}
                      aria-expanded={activeMenu === review.id}
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === review.id ? null : review.id,
                        )
                      }
                      className="rounded-lg p-2 text-[#817B6F] hover:bg-[#F1F0E8]"
                    >
                      <MoreHorizontal size={20} />
                    </button>

                    {activeMenu === review.id && (
                      <div className="absolute right-0 top-10 z-20 w-44 rounded-xl border border-[#E8E5D9] bg-white p-1 shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            onView(review);
                            setActiveMenu(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5B4632] hover:bg-[#F8F7F1]"
                        >
                          <Eye size={16} />
                          View Details
                        </button>

                        {review.status !== "approved" && (
                          <button
                            type="button"
                            onClick={() => {
                              onApprove(review);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5B4632] hover:bg-[#F8F7F1]"
                          >
                            <Check size={16} />
                            Approve Review
                          </button>
                        )}

                        {review.status !== "rejected" && (
                          <button
                            type="button"
                            onClick={() => {
                              onReject(review);
                              setActiveMenu(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5B4632] hover:bg-[#F8F7F1]"
                          >
                            <X size={16} />
                            Reject Review
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
