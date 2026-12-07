"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  Eye,
  Ban,
  UserCheck,
  Trash2,
} from "lucide-react";

import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import type { User } from "@/types";

interface UserTableProps {
  users: User[];
  onView?: (user: User) => void;
  onToggleStatus?: (user: User) => void;
  onDelete?: (user: User) => void;
}

export function UserTable({
  users,
  onView,
  onToggleStatus,
  onDelete,
}: UserTableProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  if (users.length === 0) {
    return (
      <EmptyState
        title="No users found"
        description="There are no users to display. Try changing your search or filters."
      />
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-[#E8E5D9] bg-white">
      <table className="w-full min-w-[850px] text-left text-sm">
        <thead className="bg-[#F8F7F1] text-xs uppercase tracking-wider text-[#817B6F]">
          <tr>
            <th className="px-5 py-4 font-semibold">User</th>
            <th className="px-5 py-4 font-semibold">Role</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 font-semibold">Joined Date</th>
            <th className="px-5 py-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#E8E5D9]">
          {users.map((user) => (
            <tr
              key={user.id}
              className="transition-colors hover:bg-[#F8F7F1]"
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9EDDF] text-sm font-semibold text-[#5B4632]">
                    {user.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="font-medium text-[#5B4632]">
                      {user.name}
                    </p>
                    <p className="text-xs text-[#817B6F]">
                      {user.email}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4">
                <Badge
                  variant={
                    user.role === "ADMIN"
                      ? "info"
                      : user.role === "AUTHOR"
                        ? "warning"
                        : "default"
                  }
                >
                  {user.role}
                </Badge>
              </td>

              <td className="px-5 py-4">
                <Badge
                  variant={
                    user.status === "active"
                      ? "success"
                      : user.status === "suspended"
                        ? "danger"
                        : "default"
                  }
                >
                  {user.status.charAt(0).toUpperCase() +
                    user.status.slice(1)}
                </Badge>
              </td>

              <td className="px-5 py-4 text-[#817B6F]">
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString()
                  : "—"}
              </td>

              <td className="px-5 py-4">
                <div className="relative flex justify-end">
                  <button
                    type="button"
                    aria-label={`Actions for ${user.name}`}
                    aria-expanded={activeMenu === user.id}
                    onClick={() =>
                      setActiveMenu(
                        activeMenu === user.id ? null : user.id,
                      )
                    }
                    className="rounded-lg p-2 text-[#817B6F] hover:bg-[#F1F0E8] hover:text-[#5B4632]"
                  >
                    <MoreHorizontal size={20} />
                  </button>

                  {activeMenu === user.id && (
                    <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-[#E8E5D9] bg-white p-1 shadow-lg">
                      <button
                        type="button"
                        onClick={() => {
                          onView?.(user);
                          setActiveMenu(null);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5B4632] hover:bg-[#F8F7F1]"
                      >
                        <Eye size={16} />
                        View Details
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onToggleStatus?.(user);
                          setActiveMenu(null);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5B4632] hover:bg-[#F8F7F1]"
                      >
                        {user.status === "active" ? (
                          <>
                            <Ban size={16} />
                            Suspend User
                          </>
                        ) : (
                          <>
                            <UserCheck size={16} />
                            Activate User
                          </>
                        )}
                      </button>

                      <div className="my-1 border-t border-[#E8E5D9]" />

                      <button
                        type="button"
                        onClick={() => {
                          onDelete?.(user);
                          setActiveMenu(null);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#C66B60] hover:bg-[#F8E8E5]"
                      >
                        <Trash2 size={16} />
                        Delete User
                      </button>
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
