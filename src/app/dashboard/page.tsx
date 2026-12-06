
import {
  BookOpen,
  Users,
  UserRound,
  BookMarked,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
} from "lucide-react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import PageHeader from "@/components/layout/PageHeader";

const statistics = [
  {
    title: "Total Books",
    value: "2,450",
    change: "+12.5%",
    description: "Compared to last month",
    icon: BookOpen,
    positive: true,
    iconBg: "bg-[#E9EDDF]",
    iconColor: "text-[#7D8D5B]",
  },
  {
    title: "Total Users",
    value: "1,840",
    change: "+8.2%",
    description: "Compared to last month",
    icon: Users,
    positive: true,
    iconBg: "bg-[#F8F2E5]",
    iconColor: "text-[#966F35]",
  },
  {
    title: "Active Authors",
    value: "128",
    change: "+4.6%",
    description: "Compared to last month",
    icon: UserRound,
    positive: true,
    iconBg: "bg-[#FCEBDD]",
    iconColor: "text-[#C66A26]",
  },
  {
    title: "Borrowed Books",
    value: "356",
    change: "-2.4%",
    description: "Compared to last month",
    icon: BookMarked,
    positive: false,
    iconBg: "bg-[#EAF0F3]",
    iconColor: "text-[#7895A6]",
  },
];

const borrowingData = [
  { month: "Jan", value: 35 },
  { month: "Feb", value: 52 },
  { month: "Mar", value: 43 },
  { month: "Apr", value: 68 },
  { month: "May", value: 55 },
  { month: "Jun", value: 78 },
  { month: "Jul", value: 62 },
  { month: "Aug", value: 88 },
  { month: "Sep", value: 72 },
  { month: "Oct", value: 95 },
  { month: "Nov", value: 80 },
  { month: "Dec", value: 100 },
];

const recentBooks = [
  {
    title: "The Art of Architecture",
    author: "William Morris",
    category: "Architecture & Design",
    status: "Published",
    date: "Dec 05, 2026",
  },
  {
    title: "Modern Computer Science",
    author: "Alan Turing",
    category: "Computer Science",
    status: "Published",
    date: "Dec 04, 2026",
  },
  {
    title: "The Natural World",
    author: "David Attenborough",
    category: "Natural History",
    status: "Draft",
    date: "Dec 03, 2026",
  },
  {
    title: "Stories of the City",
    author: "Jane Jacobs",
    category: "Urban History",
    status: "Published",
    date: "Dec 02, 2026",
  },
];

const recentActivities = [
  {
    title: "New user registered",
    detail: "A new reader joined Smart Library.",
    time: "10 minutes ago",
    color: "bg-[#9FAE77]",
  },
  {
    title: "New book uploaded",
    detail: "The Art of Architecture was uploaded.",
    time: "35 minutes ago",
    color: "bg-[#C66A26]",
  },
  {
    title: "Author application received",
    detail: "A reader submitted an author application.",
    time: "1 hour ago",
    color: "bg-[#7895A6]",
  },
  {
    title: "New review submitted",
    detail: "A reader submitted a book review.",
    time: "2 hours ago",
    color: "bg-[#966F35]",
  },
];

const popularBooks = [
  { title: "The Art of Architecture", author: "William Morris", borrowed: 245 },
  { title: "Modern Computer Science", author: "Alan Turing", borrowed: 198 },
  { title: "The Natural World", author: "David Attenborough", borrowed: 176 },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="w-full">
        <PageHeader
          title="Dashboard Overview"
          description="Welcome to Smart Library. Here's an overview of your library activity."
        />

        {/* Statistics */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((stat) => {
            const Icon = stat.icon;
            const TrendIcon = stat.positive ? ArrowUpRight : ArrowDownRight;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#817B6F]">
                      {stat.title}
                    </p>
                    <h3 className="mt-3 text-3xl font-bold text-[#5B4632]">
                      {stat.value}
                    </h3>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.iconBg}`}>
                    <Icon size={22} className={stat.iconColor} />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`flex items-center gap-1 font-semibold ${
                      stat.positive ? "text-[#6F8D62]" : "text-[#C66B60]"
                    }`}
                  >
                    <TrendIcon size={14} />
                    {stat.change}
                  </span>
                  <span className="text-[#A6A092]">{stat.description}</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Borrowing Chart and Activities */}
        <section className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm xl:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-[#5B4632]">
                  Borrowing Activity
                </h3>
                <p className="mt-1 text-sm text-[#817B6F]">
                  Monthly book borrowing overview
                </p>
              </div>

              <span className="rounded-lg bg-[#F1F0E8] px-3 py-2 text-xs font-medium text-[#5B4632]">
                2026
              </span>
            </div>

            <div className="mt-8 flex h-64 items-end gap-2 sm:gap-4">
              {borrowingData.map((item) => (
                <div
                  key={item.month}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <div className="flex w-full flex-1 items-end">
                    <div
                      title={`${item.value} borrowing units`}
                      className="w-full rounded-t-md bg-[#9FAE77] transition-colors hover:bg-[#7D8D5B]"
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-[#817B6F] sm:text-xs">
                    {item.month}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#817B6F]">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#9FAE77]" />
              Books borrowed
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm">
            <h3 className="text-lg font-bold text-[#5B4632]">
              Recent Activities
            </h3>
            <p className="mt-1 text-sm text-[#817B6F]">
              Latest library updates
            </p>

            <div className="mt-6 space-y-6">
              {recentActivities.map((activity) => (
                <div key={activity.title} className="flex gap-3">
                  <div
                    className={`mt-1 h-3 w-3 shrink-0 rounded-full ${activity.color}`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#5B4632]">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#817B6F]">
                      {activity.detail}
                    </p>
                    <p className="mt-2 flex items-center gap-1 text-xs text-[#A6A092]">
                      <Clock size={12} />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Books */}
        <section className="mt-6 rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#5B4632]">
                Recent Books
              </h3>
              <p className="mt-1 text-sm text-[#817B6F]">
                Recently added books in your library
              </p>
            </div>

            <span className="text-sm font-semibold text-[#7D8D5B]">
              Latest uploads
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E8E5D9] text-xs uppercase tracking-wider text-[#A6A092]">
                  <th className="px-3 py-3 font-semibold">Book Title</th>
                  <th className="px-3 py-3 font-semibold">Author</th>
                  <th className="px-3 py-3 font-semibold">Category</th>
                  <th className="px-3 py-3 font-semibold">Status</th>
                  <th className="px-3 py-3 font-semibold">Added Date</th>
                </tr>
              </thead>

              <tbody>
                {recentBooks.map((book) => (
                  <tr
                    key={book.title}
                    className="border-b border-[#E8E5D9] last:border-0 hover:bg-[#F8F7F1]"
                  >
                    <td className="px-3 py-4 font-semibold text-[#5B4632]">
                      {book.title}
                    </td>
                    <td className="px-3 py-4 text-[#817B6F]">
                      {book.author}
                    </td>
                    <td className="px-3 py-4 text-[#817B6F]">
                      {book.category}
                    </td>
                    <td className="px-3 py-4">
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                          book.status === "Published"
                            ? "bg-[#E9EDDF] text-[#6F8D62]"
                            : "bg-[#F8F2E5] text-[#966F35]"
                        }`}
                      >
                        {book.status}
                      </span>
                    </td>
                    <td className="px-3 py-4 text-[#817B6F]">
                      {book.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Popular Books */}
        <section className="mt-6 rounded-2xl border border-[#E8E5D9] bg-white p-5 shadow-sm">
          <h3 className="text-lg font-bold text-[#5B4632]">Popular Books</h3>
          <p className="mt-1 text-sm text-[#817B6F]">
            Books with the highest borrowing activity
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {popularBooks.map((book, index) => (
              <div
                key={book.title}
                className="rounded-xl border border-[#E8E5D9] bg-[#F8F7F1] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#A6A092]">
                    RANK #{index + 1}
                  </span>
                  <TrendingUp size={17} className="text-[#7D8D5B]" />
                </div>

                <h4 className="mt-3 font-semibold text-[#5B4632]">
                  {book.title}
                </h4>
                <p className="mt-1 text-xs text-[#817B6F]">
                  {book.author}
                </p>

                <p className="mt-4 text-sm font-semibold text-[#7D8D5B]">
                  {book.borrowed} borrows
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
