
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserRound,
  BookOpen,
  FolderOpen,
  MessageSquare,
  Bell,
  ChartNoAxesCombined,
  Settings,
  Library,
  X,
} from "lucide-react";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const navigationItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Users", href: "/users", icon: Users },
  { label: "Authors", href: "/authors", icon: UserRound },
  { label: "Books", href: "/books", icon: BookOpen },
  { label: "Categories", href: "/categories", icon: FolderOpen },
  { label: "Reviews & Reports", href: "/reviews", icon: MessageSquare },
  { label: "Notifications", href: "/notifications", icon: Bell },
  {
    label: "Analytics & Reports",
    href: "/analytics",
    icon: ChartNoAxesCombined,
  },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar({
  isOpen = false,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#E8E5D9] bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-[#E8E5D9] px-6">
          <Link
            href="/dashboard"
            className="flex items-center gap-3"
            onClick={onClose}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9FAE77] text-white">
              <Library size={23} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-[#5B4632]">
                Smart Library
              </h1>
              <p className="text-xs text-[#817B6F]">Admin Panel</p>
            </div>
          </Link>

          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="rounded-lg p-2 text-[#817B6F] hover:bg-[#F1F0E8] lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[#A6A092]">
            Main Menu
          </p>

          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#9FAE77] text-white"
                    : "text-[#5B4632] hover:bg-[#F1F0E8]"
                }`}
              >
                <Icon size={20} strokeWidth={1.8} className={isActive ? "!text-white" : "text-[#5B4632]"} />
                <span className={isActive ? "!text-white" : "text-[#5B4632]"}>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#E8E5D9] p-4">
          <p className="text-center text-xs text-[#A6A092]">
            Smart Library Admin
          </p>
          <p className="mt-1 text-center text-xs text-[#A6A092]">
            Discover. Read. Learn.
          </p>
        </div>
      </aside>
    </>
  );
}



