import type { CategoryAnalytics } from "../types";

interface CategoryAnalyticsChartProps {
  data: CategoryAnalytics[];
}

export function CategoryAnalyticsChart({
  data,
}: CategoryAnalyticsChartProps) {
  return (
    <section className="rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm">
      <h3 className="text-lg font-bold text-[#5B4632]">
        Category Analytics
      </h3>

      <p className="mt-1 text-sm text-[#817B6F]">
        Book distribution across library categories
      </p>

      <div className="mt-6 space-y-5">
        {data.map((category) => (
          <div key={category.categoryId}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="truncate text-sm font-medium text-[#3D382F]">
                {category.categoryName}
              </span>

              <span className="shrink-0 text-xs font-semibold text-[#817B6F]">
                {category.bookCount.toLocaleString()} books - {category.percentage}%
              </span>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-[#F1F0E8]">
              <div
                className="h-full rounded-full bg-[#9FAE77]"
                style={{ width: `${category.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
