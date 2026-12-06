"use client";

import { Eye } from "lucide-react";

import type {
  AuthorApplication,
  AuthorApplicationStatus,
} from "@/features/authors/author-application.types";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";

interface AuthorApplicationTableProps {
  applications: AuthorApplication[];
  onView?: (application: AuthorApplication) => void;
}

const statusConfig: Record<
  AuthorApplicationStatus,
  { label: string; variant: "success" | "warning" | "danger" }
> = {
  PENDING: { label: "Pending", variant: "warning" },
  APPROVED: { label: "Approved", variant: "success" },
  REJECTED: { label: "Rejected", variant: "danger" },
};

export function AuthorApplicationTable({
  applications,
  onView,
}: AuthorApplicationTableProps) {
  if (applications.length === 0) {
    return (
      <EmptyState
        title="No applications found"
        description="There are no author applications to display."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#E8E5D9] bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left">
          <thead className="bg-[#F8F7F1]">
            <tr>
              <th className="px-5 py-4 text-sm font-semibold text-[#5B4632]">
                Applicant
              </th>
              <th className="px-5 py-4 text-sm font-semibold text-[#5B4632]">
                Status
              </th>
              <th className="px-5 py-4 text-sm font-semibold text-[#5B4632]">
                Submitted Date
              </th>
              <th className="px-5 py-4 text-right text-sm font-semibold text-[#5B4632]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E8E5D9]">
            {applications.map((application) => {
              const status = statusConfig[application.status];

              return (
                <tr
                  key={application.id}
                  className="transition-colors hover:bg-[#F8F7F1]/60"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-[#3D382F]">
                      {application.fullName}
                    </p>
                    <p className="mt-1 text-sm text-[#817B6F]">
                      {application.email}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <Badge variant={status.variant}>
                      {status.label}
                    </Badge>
                  </td>

                  <td className="px-5 py-4 text-sm text-[#817B6F]">
                    {new Date(application.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Eye size={16} />}
                      onClick={() => onView?.(application)}
                    >
                      View Details
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}