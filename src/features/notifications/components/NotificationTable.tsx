"use client";

import { Bell, Pencil, Eye, Trash2, Send } from "lucide-react";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import type { Notification } from "../types";

interface NotificationTableProps {
  notifications: Notification[];
  onView: (notification: Notification) => void;
  onEdit: (notification: Notification) => void;
  onDelete: (notification: Notification) => void;
  onPublish: (notification: Notification) => void;
}

export function NotificationTable({
  notifications,
  onView,
  onEdit,
  onDelete,
  onPublish,
}: NotificationTableProps) {
  const formatDate = (date?: string) => {
    if (!date) return "Not published";
    return new Date(date).toLocaleDateString();
  };

  if (notifications.length === 0) {
    return (
      <EmptyState
        title="No notifications found"
        description="Create a notification or adjust your search and filters."
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#E8E5D9] bg-white">
      <table className="w-full min-w-[850px] text-left">
        <thead className="bg-[#F8F7F1] text-xs uppercase text-[#817B6F]">
          <tr>
            <th className="px-5 py-4 font-semibold">Notification</th>
            <th className="px-5 py-4 font-semibold">Type</th>
            <th className="px-5 py-4 font-semibold">Target</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 font-semibold">Published Date</th>
            <th className="px-5 py-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#E8E5D9]">
          {notifications.map((notification) => (
            <tr key={notification.id} className="hover:bg-[#F8F7F1]/60">
              <td className="px-5 py-4">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-[#E9EDDF] p-2 text-[#7D8D5B]">
                    <Bell size={18} />
                  </div>
                  <div className="max-w-xs">
                    <p className="font-medium text-[#3D382F]">
                      {notification.title}
                    </p>
                    <p className="mt-1 truncate text-sm text-[#817B6F]">
                      {notification.message}
                    </p>
                    <p className="mt-1 text-xs text-[#A6A092]">
                      {notification.id}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4 text-sm text-[#5B4632]">
                {notification.type.replaceAll("_", " ")}
              </td>

              <td className="px-5 py-4 text-sm text-[#5B4632]">
                {notification.target}
              </td>

              <td className="px-5 py-4">
                <Badge
                  variant={
                    notification.status === "PUBLISHED" ? "success" : "warning"
                  }
                >
                  {notification.status}
                </Badge>
              </td>

              <td className="px-5 py-4 text-sm text-[#817B6F]">
                {formatDate(notification.publishedAt)}
              </td>

              <td className="px-5 py-4">
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onView(notification)}
                    title="View notification"
                    className="rounded-lg p-2 text-[#817B6F] hover:bg-[#F1F0E8] hover:text-[#5B4632]"
                  >
                    <Eye size={17} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onEdit(notification)}
                    title="Edit notification"
                    className="rounded-lg p-2 text-[#817B6F] hover:bg-[#F1F0E8] hover:text-[#5B4632]"
                  >
                    <Pencil size={17} />
                  </button>

                  {notification.status === "DRAFT" && (
                    <button
                      type="button"
                      onClick={() => onPublish(notification)}
                      title="Publish notification"
                      className="rounded-lg p-2 text-[#6F8D62] hover:bg-[#E9EDDF]"
                    >
                      <Send size={17} />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onDelete(notification)}
                    title="Delete notification"
                    className="rounded-lg p-2 text-[#C66B60] hover:bg-[#FCEDEA]"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}