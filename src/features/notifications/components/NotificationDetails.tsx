import { Bell, Calendar, Users, Tag } from "lucide-react";
import Badge from "@/components/ui/Badge";
import type { Notification } from "../types";

interface NotificationDetailsProps {
  notification: Notification;
}

export function NotificationDetails({
  notification,
}: NotificationDetailsProps) {
  const formatDate = (date?: string) => {
    if (!date) return "Not available";
    return new Date(date).toLocaleString();
  };

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-4">
        <div className="rounded-xl bg-[#E9EDDF] p-3 text-[#7D8D5B]">
          <Bell size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold text-[#3D382F]">
            {notification.title}
          </h3>
          <p className="mt-1 text-sm text-[#A6A092]">
            {notification.id}
          </p>
          <div className="mt-3">
            <Badge
              variant={
                notification.status === "PUBLISHED" ? "success" : "warning"
              }
            >
              {notification.status}
            </Badge>
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-[#F8F7F1] p-4">
        <p className="mb-2 text-xs font-semibold uppercase text-[#817B6F]">
          Message
        </p>
        <p className="whitespace-pre-wrap text-sm leading-6 text-[#5B4632]">
          {notification.message}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <Tag size={18} className="mt-0.5 text-[#9FAE77]" />
          <div>
            <p className="text-xs text-[#A6A092]">Notification Type</p>
            <p className="mt-1 text-sm font-medium text-[#5B4632]">
              {notification.type.replaceAll("_", " ")}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Users size={18} className="mt-0.5 text-[#9FAE77]" />
          <div>
            <p className="text-xs text-[#A6A092]">Target Audience</p>
            <p className="mt-1 text-sm font-medium text-[#5B4632]">
              {notification.target}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Calendar size={18} className="mt-0.5 text-[#9FAE77]" />
          <div>
            <p className="text-xs text-[#A6A092]">Created At</p>
            <p className="mt-1 text-sm font-medium text-[#5B4632]">
              {formatDate(notification.createdAt)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Calendar size={18} className="mt-0.5 text-[#9FAE77]" />
          <div>
            <p className="text-xs text-[#A6A092]">Published At</p>
            <p className="mt-1 text-sm font-medium text-[#5B4632]">
              {formatDate(notification.publishedAt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}