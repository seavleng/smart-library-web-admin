"use client";

import { CalendarDays, Mail, User, BookOpen, FileText } from "lucide-react";

import type {
  AuthorApplication,
  AuthorApplicationStatus,
} from "@/features/authors/author-application.types";

import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface AuthorApplicationDetailsProps {
  application: AuthorApplication;
  onClose: () => void;
  onApprove?: (application: AuthorApplication) => void;
  onReject?: (application: AuthorApplication) => void;
}

const statusConfig: Record<
  AuthorApplicationStatus,
  { label: string; variant: "success" | "warning" | "danger" }
> = {
  PENDING: { label: "Pending", variant: "warning" },
  APPROVED: { label: "Approved", variant: "success" },
  REJECTED: { label: "Rejected", variant: "danger" },
};

export function AuthorApplicationDetails({
  application,
  onClose,
  onApprove,
  onReject,
}: AuthorApplicationDetailsProps) {
  const status = statusConfig[application.status];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[#817B6F]">
            Application ID: {application.id}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#3D382F]">
            Applicant Information
          </h3>
        </div>

        <Badge variant={status.variant}>{status.label}</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <User size={18} className="mt-1 text-[#9FAE77]" />
          <div>
            <p className="text-xs text-[#817B6F]">Full Name</p>
            <p className="font-medium text-[#3D382F]">
              {application.fullName}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail size={18} className="mt-1 text-[#9FAE77]" />
          <div>
            <p className="text-xs text-[#817B6F]">Email Address</p>
            <p className="font-medium text-[#3D382F]">
              {application.email}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CalendarDays size={18} className="mt-1 text-[#9FAE77]" />
          <div>
            <p className="text-xs text-[#817B6F]">Submitted Date</p>
            <p className="font-medium text-[#3D382F]">
              {new Date(application.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <BookOpen size={18} className="mt-1 text-[#9FAE77]" />
          <div>
            <p className="text-xs text-[#817B6F]">Writing Experience</p>
            <p className="font-medium text-[#3D382F]">
              {application.writingExperience}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold text-[#5B4632]">Biography</h4>
        <p className="whitespace-pre-wrap text-sm leading-6 text-[#817B6F]">
          {application.biography}
        </p>
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold text-[#5B4632]">
          Reason for Applying
        </h4>
        <p className="whitespace-pre-wrap text-sm leading-6 text-[#817B6F]">
          {application.reason}
        </p>
      </div>

      {application.sampleWork && (
        <div className="space-y-2">
          <h4 className="flex items-center gap-2 font-semibold text-[#5B4632]">
            <FileText size={17} />
            Sample Work
          </h4>
          <p className="break-all text-sm text-[#817B6F]">
            {application.sampleWork}
          </p>
        </div>
      )}

      {application.adminNote && (
        <div className="rounded-lg bg-[#F8F7F1] p-4">
          <h4 className="font-semibold text-[#5B4632]">Admin Note</h4>
          <p className="mt-2 text-sm text-[#817B6F]">
            {application.adminNote}
          </p>
        </div>
      )}

      {application.status === "PENDING" && (
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E8E5D9] pt-4 sm:flex-row">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>

          <Button
            variant="danger"
            onClick={() => onReject?.(application)}
          >
            Reject Application
          </Button>

          <Button
            onClick={() => onApprove?.(application)}
          >
            Approve Application
          </Button>
        </div>
      )}

      {application.status !== "PENDING" && (
        <div className="flex justify-end border-t border-[#E8E5D9] pt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      )}
    </div>
  );
}