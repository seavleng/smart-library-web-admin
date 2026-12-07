"use client";

import { useState } from "react";
import {
  MoreHorizontal,
  Eye,
  UserCheck,
  UserX,
  Trash2,
} from "lucide-react";

import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import type { Author } from "@/types";

interface AuthorTableProps {
  authors: Author[];
  onView?: (author: Author) => void;
  onToggleStatus?: (author: Author) => void;
  onDelete?: (author: Author) => void;
}

export function AuthorTable({
  authors,
  onView,
  onToggleStatus,
  onDelete,
}: AuthorTableProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  if (authors.length === 0) {
    return (
      <EmptyState
        title="No authors found"
        description="There are no authors to display. Try changing your search."
      />
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-[#E8E5D9] bg-white">
      <table className="w-full min-w-[850px] text-left text-sm">
        <thead className="bg-[#F8F7F1] text-xs uppercase tracking-wider text-[#817B6F]">
          <tr>
            <th className="px-5 py-4 font-semibold">Author</th>
            <th className="px-5 py-4 font-semibold">Total Books</th>
            <th className="px-5 py-4 font-semibold">Status</th>
            <th className="px-5 py-4 font-semibold">Joined Date</th>
            <th className="px-5 py-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#E8E5D9]">
          {authors.map((author) => (
            <tr
              key={author.id}
              className="transition-colors hover:bg-[#F8F7F1]"
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9EDDF] text-sm font-semibold text-[#5B4632]">
                    {author.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="font-medium text-[#5B4632]">
                      {author.name}
                    </p>
                    <p className="text-xs text-[#817B6F]">
                      {author.email}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4 font-medium text-[#5B4632]">
                {author.totalBooks}
              </td>

              <td className="px-5 py-4">
                <Badge
                  variant={author.status === "active" ? "success" : "danger"}
                >
                  {author.status === "active" ? "Active" : "Suspended"}
                </Badge>
              </td>

              <td className="px-5 py-4 text-[#817B6F]">
                {new Date(author.joinedAt).toLocaleDateString()}
              </td>

              <td className="px-5 py-4">
                <div className="relative flex justify-end">
                  <button
                    type="button"
                    aria-label={'Actions for ' + author.name}
                    aria-expanded={activeMenu === author.id}
                    onClick={() =>
                      setActiveMenu(
                        activeMenu === author.id ? null : author.id,
                      )
                    }
                    className="rounded-lg p-2 text-[#817B6F] hover:bg-[#F1F0E8] hover:text-[#5B4632]"
                  >
                    <MoreHorizontal size={20} />
                  </button>

                  {activeMenu === author.id && (
                    <div className="absolute right-0 top-10 z-20 w-48 rounded-xl border border-[#E8E5D9] bg-white p-1 shadow-lg">
                      <button
                        type="button"
                        onClick={() => {
                          onView?.(author);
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
                          onToggleStatus?.(author);
                          setActiveMenu(null);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#5B4632] hover:bg-[#F8F7F1]"
                      >
                        {author.status === "active" ? (
                          <>
                            <UserX size={16} />
                            Suspend Author
                          </>
                        ) : (
                          <>
                            <UserCheck size={16} />
                            Activate Author
                          </>
                        )}
                      </button>

                      <div className="my-1 border-t border-[#E8E5D9]" />

                      <button
                        type="button"
                        onClick={() => {
                          onDelete?.(author);
                          setActiveMenu(null);
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-[#C66B60] hover:bg-[#F8E8E5]"
                      >
                        <Trash2 size={16} />
                        Delete Author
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
