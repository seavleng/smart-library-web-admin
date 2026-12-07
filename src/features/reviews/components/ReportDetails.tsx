
import { Calendar, UserRound, Flag, MessageSquare } from "lucide-react";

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
  const reporter = users.find((user) => user.id === report.reporterId);
  const review = reviews.find((item) => item.id === report.reviewId);
  const reviewer = users.find((user) => user.id === report.reviewedBy);

  const formattedDate = (date?: string) =>
    date ? new Date(date).toLocaleString() : "Not available";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[#817B6F]">Report ID</p>
          <h3 className="font-semibold text-[#5B4632]">{report.id}</h3>
        </div>

        <Badge
          variant={
            report.status === "resolved"
              ? "success"
              : report.status === "rejected"
                ? "danger"
                : "warning"
          }
        >
          {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
        </Badge>
      </div>

      <div className="rounded-xl border border-[#E8E5D9] p-4">
        <h4 className="mb-3 font-semibold text-[#5B4632]">
          Report Information
        </h4>

        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <UserRound size={17} className="mt-0.5 text-[#817B6F]" />
            <div>
              <p className="text-[#817B6F]">Reported by</p>
              <p className="font-medium text-[#5B4632]">
                {reporter?.name ?? "Unknown User"}
              </p>
              <p className="text-xs text-[#817B6F]">
                {reporter?.email ?? report.reporterId}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Flag size={17} className="mt-0.5 text-[#817B6F]" />
            <div>
              <p className="text-[#817B6F]">Reason</p>
              <p className="font-medium text-[#5B4632]">{report.reason}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar size={17} className="mt-0.5 text-[#817B6F]" />
            <div>
              <p className="text-[#817B6F]">Submitted date</p>
              <p className="font-medium text-[#5B4632]">
                {formattedDate(report.createdAt)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-[#E8E5D9] pt-4">
          <p className="mb-1 text-sm text-[#817B6F]">Description</p>
          <p className="whitespace-pre-wrap text-sm leading-6 text-[#5B4632]">
            {report.description}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[#E8E5D9] p-4">
        <div className="mb-3 flex items-center gap-2">
          <MessageSquare size={17} className="text-[#817B6F]" />
          <h4 className="font-semibold text-[#5B4632]">Reported Review</h4>
        </div>

        {review ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-[#5B4632]">
                {users.find((user) => user.id === review.userId)?.name ??
                  "Unknown User"}
              </p>

              <span className="text-sm text-[#C66A26]">
                {"★".repeat(review.rating)}
                <span className="text-[#E8E5D9]">
                  {"★".repeat(5 - review.rating)}
                </span>
              </span>
            </div>

            <p className="text-sm leading-6 text-[#817B6F]">
              {review.comment}
            </p>
          </div>
        ) : (
          <p className="text-sm text-[#817B6F]">
            The reported review could not be found.
          </p>
        )}
      </div>

      {report.status !== "pending" && (
        <div className="rounded-xl border border-[#E8E5D9] bg-[#F8F7F1] p-4">
          <h4 className="mb-3 font-semibold text-[#5B4632]">Admin Review</h4>

          <div className="space-y-2 text-sm">
            <p className="text-[#817B6F]">
              Admin Note:{" "}
              <span className="text-[#5B4632]">
                {report.adminNote ?? "No note provided"}
              </span>
            </p>

            <p className="text-[#817B6F]">
              Reviewed by:{" "}
              <span className="text-[#5B4632]">
                {reviewer?.name ?? report.reviewedBy ?? "Unknown"}
              </span>
            </p>

            <p className="text-[#817B6F]">
              Reviewed date:{" "}
              <span className="text-[#5B4632]">
                {formattedDate(report.reviewedAt)}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
