
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  Bell,
  ChevronDown,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";

interface HeaderProps {
  onMenuClick?: () => void;
}

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/users": "Users",
  "/authors": "Authors",
  "/books": "Books",
  "/categories": "Categories",
  "/reviews": "Reviews & Reports",
  "/notifications": "Notifications",
  "/analytics": "Analytics & Reports",
  "/settings": "Settings",
};

export default function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);

  const pageTitle =
    pageTitles[pathname] ??
    Object.entries(pageTitles).find(([path]) =>
      pathname.startsWith(`${path}/`),
    )?.[1] ??
    "Smart Library";

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E8E5D9] bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-[#5B4632] transition-colors hover:bg-[#F1F0E8] lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-xl font-bold text-[#5B4632] sm:text-2xl">
            {pageTitle}
          </h1>
          <p className="hidden text-sm text-[#817B6F] sm:block">
            Welcome back! Here&apos;s what&apos;s happening today.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <Link
          href="/notifications"
          aria-label="View notifications"
          className="relative rounded-xl border border-[#E8E5D9] p-2.5 text-[#5B4632] transition-colors hover:bg-[#F1F0E8]"
        >
          <Bell size={20} strokeWidth={1.8} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#C66A26]" />
        </Link>

        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((open) => !open)}
            aria-expanded={profileOpen}
            aria-haspopup="menu"
            className="flex items-center gap-2 rounded-xl p-1.5 transition-colors hover:bg-[#F1F0E8] sm:gap-3 sm:px-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9EDDF] text-[#5B4632]">
              <UserRound size={19} />
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-[#5B4632]">
                Admin User
              </p>
              <p className="text-xs text-[#817B6F]">Administrator</p>
            </div>

            <ChevronDown
              size={16}
              className="hidden text-[#817B6F] sm:block"
            />
          </button>

          {profileOpen && (
            <>
              <button
                type="button"
                aria-label="Close profile menu"
                className="fixed inset-0 z-40 cursor-default"
                onClick={() => setProfileOpen(false)}
              />

              <div
                role="menu"
                className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-[#E8E5D9] bg-white p-2 shadow-lg"
              >
                <div className="border-b border-[#E8E5D9] px-3 py-2 sm:hidden">
                  <p className="text-sm font-semibold text-[#5B4632]">
                    Admin User
                  </p>
                  <p className="text-xs text-[#817B6F]">Administrator</p>
                </div>

                <Link
                  href="/settings"
                  role="menuitem"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#5B4632] hover:bg-[#F1F0E8]"
                >
                  <Settings size={17} />
                  Settings
                </Link>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setProfileOpen(false)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#C66B60] hover:bg-[#F1F0E8]"
                >
                  <LogOut size={17} />
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
