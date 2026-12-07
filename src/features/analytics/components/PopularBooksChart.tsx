import type { PopularBook } from "../types";

interface PopularBooksChartProps {
  data: PopularBook[];
}

export function PopularBooksChart({ data }: PopularBooksChartProps) {
  const maxBorrowCount = Math.max(
    ...data.map((book) => book.borrowCount),
    1,
  );

  return (
    <section className="rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm">
      <div>
        <h3 className="text-lg font-bold text-[#5B4632]">
          Popular Books
        </h3>
        <p className="mt-1 text-sm text-[#817B6F]">
          Most borrowed books in the library
        </p>
      </div>

      <div className="mt-6 space-y-5">
        {data.map((book, index) => (
          <div key={book.id}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E9EDDF] text-sm font-bold text-[#5B4632]">
                  {index + 1}
                </span>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#3D382F]">
                    {book.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#817B6F]">
                    {book.author}
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-sm font-semibold text-[#5B4632]">
                {book.borrowCount.toLocaleString()} borrows
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-[#F1F0E8]">
              <div
                className="h-full rounded-full bg-[#9FAE77]"
                style={{
                  width: `${(book.borrowCount / maxBorrowCount) * 100}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
