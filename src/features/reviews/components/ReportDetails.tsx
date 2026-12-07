
import {
  Hash,
  UserRound,
  CalendarDays,
  Flag,
  MessageSquare,
  ShieldCheck,
  BookOpen,
} from "lucide-react";

import Badge from "@/components/ui/Badge";

import type { ReviewReport, Review } from "../types";
import type { User } from "@/types";

interface ReportDetailsProps {
  report: ReviewReport;
  users: User[];
  reviews: Review[];
}

export function ReportDetails({
  report,
  users,
  reviews,
}: ReportDetailsProps) {
  const reporter = users.find(
    (user) => user.id === report.reporterId,
  );

  const review = reviews.find(
    (item) => item.id === report.reviewId,
  );

  const statusVariant =
    report.status === "resolved"
      ? "success"
      : report.status === "rejected"
        ? "danger"
        : "warning";

  const formatDate = (date?: string) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const details = [
    {
      label: "Report ID",
      value: report.id,
      icon: Hash,
    },
    {
      label: "Reporter Name",
      value: reporter?.name ?? "Unknown User",
      icon: UserRound,
    },
    {
      label: "Reporter Email",
      value: reporter?.email ?? "Not available",
      icon: UserRound,
    },
    {
      label: "Reported Review ID",
      value: report.reviewId,
      icon: MessageSquare,
    },
    {
      label: "Report Reason",
      value: report.reason,
      icon: Flag,
    },
    {
      label: "Submitted Date",
      value: formatDate(report.createdAt),
      icon: CalendarDays,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center rounded-2xl bg-[#F8F7F1] px-6 py-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E9EDDF] text-[#7D8D5B]">
          <Flag size={34} />
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#5B4632]">
          Report Details
        </h3>

        <p className="mt-1 text-sm text-[#817B6F]">
          {report.id}
        </p>

        <div className="mt-4">
          <Badge variant={statusVariant}>
            {report.status.charAt(0).toUpperCase() +
              report.status.slice(1)}
          </Badge>
        </div>
      </div>

      <div>
        <h4 className="mb-4 text-sm font-semibold text-[#5B4632]">
          Report Information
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
          Report Description
        </h4>

        <div className="rounded-xl border border-[#E8E5D9] bg-white p-4">
          <p className="whitespace-pre-wrap text-sm leading-6 text-[#5B4632]">
            {report.description}
          </p>
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-[#5B4632]">
          Reported Review
        </h4>

        <div className="rounded-xl border border-[#E8E5D9] bg-white p-4">
          {review ? (
            <>
              <div className="flex items-center gap-2 text-[#7D8D5B]">
                <BookOpen size={17} />
                <span className="text-xs font-medium text-[#817B6F]">
                  Review by{" "}
                  {users.find((user) => user.id === review.userId)?.name ??
                    "Unknown User"}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1 text-[#C66A26]">
                {"★".repeat(review.rating)}
                <span className="ml-1 text-xs text-[#817B6F]">
                  ({review.rating}/5)
                </span>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#5B4632]">
                {review.comment}
              </p>
            </>
          ) : (
            <p className="text-sm text-[#817B6F]">
              The reported review could not be found.
            </p>
          )}
        </div>
      </div>

      {report.adminNote && (
        <div>
          <h4 className="mb-3 text-sm font-semibold text-[#5B4632]">
            Admin Review
          </h4>

          <div className="rounded-xl border border-[#E8E5D9] bg-white p-4">
            <p className="whitespace-pre-wrap text-sm leading-6 text-[#5B4632]">
              {report.adminNote}
            </p>

            <div className="mt-4 border-t border-[#E8E5D9] pt-3 text-xs text-[#817B6F]">
              <p>Reviewed by: {report.reviewedBy ?? "Not available"}</p>
              <p className="mt-1">
                Reviewed date: {formatDate(report.reviewedAt)}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-start gap-2 rounded-xl bg-[#F8F7F1] p-4">
        <ShieldCheck
          size={18}
          className="shrink-0 text-[#7D8D5B]"
        />

        <p className="text-xs leading-5 text-[#817B6F]">
          Report information is displayed in read-only mode. Admin can
          resolve or reject pending reports from the Reports Management page.
        </p>
      </div>
    </div>
  );
}
