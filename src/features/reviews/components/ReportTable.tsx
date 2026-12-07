
"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  Eye,
  Check,
  X,
} from "lucide-react";

import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";

import type { ReviewReport, Review } from "../types";
import type { User } from "@/types";

interface ReportTableProps {
  reports: ReviewReport[];
  users: User[];
  reviews: Review[];
  onView: (report: ReviewReport) => void;
  onResolve: (report: ReviewReport) => void;
  onReject: (report: ReviewReport) => void;
}

export function ReportTable({
  reports,
  users,
  reviews,
  onView,
  onResolve,
  onReject,
}: ReportTableProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  if (reports.length === 0) {
    return (
      <EmptyState
        title="No reports found"
        description="There are no reports to display. Try changing your filters."
      />
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-[#E8E5D9] bg-white">
      <table className="w-full min-w-[950px] text-left text-sm">
        <thead className="bg-[#F8F7F1] text-xs uppercase tracking-wider text-[#817B6F]">
          <tr>
            <th className="px-5 py-4 font-semibold">Report ID</th>
            <th className="px-5 py-4 font-semibold">Reporter</th>
            <th className="px-5 py-4 font-semibold">Reason</th>
            <th className="px-5 py-4 font-semibold">Reported Review</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#E8E5D9]">
          {reports.map((report) => {
            const reporter = users.find(
              (user) => user.id === report.reporterId,
            );

            const review = reviews.find(
              (item) => item.id === report.reviewId,
            );

            return (
              <tr
                key={report.id}
                className="transition-colors hover:bg-[#F8F7F1]"
              >
                <td className="px-5 py-4 font-medium text-[#5B4632]">
                  {report.id}
                </td>

                <td className="px-5 py-4">
                  <p className="font-medium text-[#5B4632]">
                    {reporter?.name ?? "Unknown User"}
                  </p>
                  <p className="text-xs text-[#817B6F]">
                    {reporter?.email ?? report.reporterId}
                  </p>
                </td>

                <td className="px-5 py-4 text-[#5B4632]">
                  {report.reason}
                </td>

                <td className="max-w-[220px] px-5 py-4 text-[#817B6F]">
                  <p className="line-clamp-2">
                    {review?.comment ?? "Review not found"}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <Badge
                    variant={
                      report.status === "resolved"
                        ? "success"
                        : report.status === "rejected"
                          ? "danger"
                          : "warning"
                    }
                  >
                    {report.status.charAt(0).toUpperCase() +
                      report.status.slice(1)}
                  </Badge>
                </td>

                <td className="px-5 py-4">
                  <div className="relative flex justify-end">
                    <button
                      type="button"
                      aria-label={`Actions for ${report.id}`}
                      aria-expanded={activeMenu === report.id}
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === report.id ? null : report.id,
                        )
                      }
                      className="rounded-lg p-2 text-[#817B6F] hover:bg-[#F1F0E8]"
                    >
                      <MoreHorizontal size={20} />
                    </button>

                    {activeMenu === report.id && (
                      <div className="absolute right-0 top-10 z-20 w-44 rounded-xl border border-[#E8E5D9] bg-white p-1 shadow-lg">
                        <button
                          type="button"
                          onClick={() => {
                            onView(report);
                            setActiveMenu(null);
                          }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5B4632] hover:bg-[#F8F7F1]"
                        >
                          <Eye size={16} />
                          View Details
                        </button>

                        {report.status === "pending" && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                onResolve(report);
                                setActiveMenu(null);
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5B4632] hover:bg-[#F8F7F1]"
                            >
                              <Check size={16} />
                              Resolve Report
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                onReject(report);
                                setActiveMenu(null);
                              }}
                              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5B4632] hover:bg-[#F8F7F1]"
                            >
                              <X size={16} />
                              Reject Report
                            </button>
                          </>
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
