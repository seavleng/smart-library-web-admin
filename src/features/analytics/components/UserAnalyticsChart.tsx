import type { UserAnalytics } from "../types";

interface UserAnalyticsChartProps {
  data: UserAnalytics[];
}

export function UserAnalyticsChart({ data }: UserAnalyticsChartProps) {
  const totalUsers = data.reduce((total, item) => total + item.count, 0);

  return (
    <section className="rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm">
      <h3 className="text-lg font-bold text-[#5B4632]">
        User Analytics
      </h3>
      <p className="mt-1 text-sm text-[#817B6F]">
        Distribution of registered users by role
      </p>

      <div className="mt-6 space-y-6">
        {data.map((item) => {
          const isReader = item.role === "READER";

          return (
            <div key={item.role}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#3D382F]">
                  {isReader ? "Readers" : "Authors"}
                </span>
                <span className="text-sm font-semibold text-[#5B4632]">
                  {item.count.toLocaleString()} ({item.percentage}%)
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-[#F1F0E8]">
                <div
                  className={`h-full rounded-full ${
                    isReader ? "bg-[#9FAE77]" : "bg-[#966F35]"
                  }`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 border-t border-[#E8E5D9] pt-4">
        <p className="text-sm text-[#817B6F]">Total registered users</p>
        <p className="mt-1 text-2xl font-bold text-[#5B4632]">
          {totalUsers.toLocaleString()}
        </p>
      </div>
    </section>
  );
}
