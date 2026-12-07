
import {
  Hash,
  UserRound,
  BookOpen,
  Star,
  CalendarDays,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

import Badge from "@/components/ui/Badge";

import type { Review } from "../types";
import type { User, Book } from "@/types";

interface ReviewDetailsProps {
  review: Review;
  users: User[];
  books: Book[];
}

export function ReviewDetails({
  review,
  users,
  books,
}: ReviewDetailsProps) {
  const user = users.find((item) => item.id === review.userId);
  const book = books.find((item) => item.id === review.bookId);

  const statusVariant =
    review.status === "approved"
      ? "success"
      : review.status === "rejected"
        ? "danger"
        : "warning";

  const createdDate = new Date(review.createdAt).toLocaleDateString(
    undefined,
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  const details = [
    {
      label: "Review ID",
      value: review.id,
      icon: Hash,
    },
    {
      label: "Reviewer Name",
      value: user?.name ?? "Unknown User",
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: user?.email ?? "Not available",
      icon: UserRound,
    },
    {
      label: "Book Title",
      value: book?.title ?? "Unknown Book",
      icon: BookOpen,
    },
    {
      label: "Rating",
      value: `${review.rating} out of 5 stars`,
      icon: Star,
    },
    {
      label: "Submitted Date",
      value: createdDate,
      icon: CalendarDays,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center rounded-2xl bg-[#F8F7F1] px-6 py-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E9EDDF] text-[#5B4632]">
          <MessageSquare size={34} />
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#5B4632]">
          Review Details
        </h3>

        <p className="mt-1 text-sm text-[#817B6F]">
          {book?.title ?? "Unknown Book"}
        </p>

        <div className="mt-4 flex items-center gap-1 text-lg text-[#C66A26]">
          {"★".repeat(review.rating)}
          <span className="ml-2 text-sm text-[#817B6F]">
            ({review.rating}/5)
          </span>
        </div>

        <div className="mt-3">
          <Badge variant={statusVariant}>
            {review.status.charAt(0).toUpperCase() +
              review.status.slice(1)}
          </Badge>
        </div>
      </div>

      <div>
        <h4 className="mb-4 text-sm font-semibold text-[#5B4632]">
          Review Information
        </h4>

        <div className="divide-y divide-[#E8E5D9] rounded-xl border border-[#E8E5D9] bg-white">
          {details.map((detail) => {
            const Icon = detail.icon;

            return (
              <div
                key={detail.label}
                className="flex items-start gap-3 px-4 py-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1F0E8] text-[#7D8D5B]">
                  <Icon size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#817B6F]">
                    {detail.label}
                  </p>

                  <p className="mt-1 break-all text-sm font-medium text-[#5B4632]">
                    {detail.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-[#5B4632]">
          Review Comment
        </h4>

        <div className="rounded-xl border border-[#E8E5D9] bg-white p-4">
          <p className="whitespace-pre-wrap text-sm leading-6 text-[#5B4632]">
            {review.comment}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-[#F8F7F1] p-4">
        <ShieldCheck
          size={18}
          className="shrink-0 text-[#7D8D5B]"
        />

        <p className="text-xs leading-5 text-[#817B6F]">
          Review information is displayed in read-only mode. Admin can
          approve or reject this review from the Reviews Management page.
        </p>
      </div>
    </div>
  );
}
