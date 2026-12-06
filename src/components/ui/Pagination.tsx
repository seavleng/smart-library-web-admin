
"use client";

import {
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
} from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: (number | "ellipsis")[] = [];

  const startPage = Math.max(1, currentPage - siblingCount);
  const endPage = Math.min(
    totalPages,
    currentPage + siblingCount,
  );

  if (startPage > 1) {
    pages.push(1);

    if (startPage > 2) {
      pages.push("ellipsis");
    }
  }

  for (let page = startPage; page <= endPage; page++) {
    pages.push(page);
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      pages.push("ellipsis");
    }

    pages.push(totalPages);
  }

  const buttonStyle =
    "flex h-9 min-w-9 items-center justify-center rounded-lg border border-[#E8E5D9] px-2 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-3"
    >
      <p className="text-sm text-[#817B6F]">
        Page <span className="font-semibold text-[#5B4632]">{currentPage}</span>{" "}
        of <span className="font-semibold text-[#5B4632]">{totalPages}</span>
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Previous page"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={`${buttonStyle} text-[#5B4632] hover:bg-[#F1F0E8]`}
        >
          <ChevronLeft size={17} />
        </button>

        {pages.map((page, index) =>
          page === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              className="flex h-9 w-7 items-center justify-center text-[#A6A092]"
            >
              <MoreHorizontal size={18} />
            </span>
          ) : (
            <button
              key={page}
              type="button"
              aria-label={`Go to page ${page}`}
              aria-current={
                currentPage === page ? "page" : undefined
              }
              onClick={() => onPageChange(page)}
              className={`${buttonStyle} ${
                currentPage === page
                  ? "border-[#9FAE77] bg-[#9FAE77] text-white"
                  : "text-[#5B4632] hover:bg-[#F1F0E8]"
              }`}
            >
              {page}
            </button>
          ),
        )}

        <button
          type="button"
          aria-label="Next page"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={`${buttonStyle} text-[#5B4632] hover:bg-[#F1F0E8]`}
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </nav>
  );
}
