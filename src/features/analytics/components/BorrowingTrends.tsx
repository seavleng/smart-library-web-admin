import type { BorrowingTrend } from "../types";

interface BorrowingTrendsProps {
  data: BorrowingTrend[];
}

export function BorrowingTrends({ data }: BorrowingTrendsProps) {
  const maxValue = Math.max(
    ...data.flatMap((item) => [item.borrowings, item.returns]),
    1,
  );

  return (
    <section className="rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#5B4632]">
            Borrowing Trends
          </h3>
          <p className="mt-1 text-sm text-[#817B6F]">
            Monthly borrowing and return activities
          </p>
        </div>

        <span className="rounded-lg bg-[#F1F0E8] px-3 py-2 text-xs font-medium text-[#5B4632]">
          2026
        </span>
      </div>

      <div className="mt-8 flex h-64 items-end gap-2 sm:gap-4">
        {data.map((item) => (
          <div
            key={item.date}
            className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="flex w-full flex-1 items-end justify-center gap-1">
              <div
                title={`${item.borrowings} borrowings`}
                className="w-1/2 max-w-5 rounded-t-md bg-[#9FAE77] transition-colors hover:bg-[#7D8D5B]"
                style={{
                  height: `${(item.borrowings / maxValue) * 100}%`,
                }}
              />

              <div
                title={`${item.returns} returns`}
                className="w-1/2 max-w-5 rounded-t-md bg-[#966F35] transition-colors hover:bg-[#7B592C]"
                style={{
                  height: `${(item.returns / maxValue) * 100}%`,
                }}
              />
            </div>

            <span className="text-[10px] text-[#817B6F] sm:text-xs">
              {item.date}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-[#817B6F]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#9FAE77]" />
          Books Borrowed
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#966F35]" />
          Books Returned
        </div>
      </div>
    </section>
  );
}
