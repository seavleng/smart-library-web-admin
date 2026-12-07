import {
  BookOpen,
  Users,
  UserRound,
  BookMarked,
} from "lucide-react";

import type { AnalyticsOverviewData } from "../types";

interface AnalyticsOverviewProps {
  data: AnalyticsOverviewData;
}

export function AnalyticsOverview({ data }: AnalyticsOverviewProps) {
  const statistics = [
    {
      title: "Total Books",
      value: data.totalBooks,
      icon: BookOpen,
      iconBg: "bg-[#E9EDDF]",
      iconColor: "text-[#7D8D5B]",
      description: "Books in the library",
    },
    {
      title: "Total Users",
      value: data.totalUsers,
      icon: Users,
      iconBg: "bg-[#F8F2E5]",
      iconColor: "text-[#966F35]",
      description: "Registered accounts",
    },
    {
      title: "Active Authors",
      value: data.totalAuthors,
      icon: UserRound,
      iconBg: "bg-[#FCEBDD]",
      iconColor: "text-[#C66A26]",
      description: "Approved authors",
    },
    {
      title: "Total Borrowings",
      value: data.totalBorrowings,
      icon: BookMarked,
      iconBg: "bg-[#EAF0F3]",
      iconColor: "text-[#7895A6]",
      description: "Recorded borrowing activities",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statistics.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-[#817B6F]">
                  {stat.title}
                </p>

                <h3 className="mt-3 text-3xl font-bold text-[#5B4632]">
                  {stat.value.toLocaleString()}
                </h3>
              </div>

              <div className={`rounded-xl p-3 ${stat.iconBg}`}>
                <Icon size={22} className={stat.iconColor} />
              </div>
            </div>

            <p className="mt-4 text-xs text-[#A6A092]">
              {stat.description}
            </p>
          </div>
        );
      })}
    </section>
  );
}
