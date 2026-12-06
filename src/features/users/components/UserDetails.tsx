
import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  Hash,
  CircleUserRound,
} from "lucide-react";

import Badge from "@/components/ui/Badge";
import type { User } from "@/types";

interface UserDetailsProps {
  user: User;
}

export function UserDetails({ user }: UserDetailsProps) {
  const roleVariant =
    user.role === "ADMIN"
      ? "info"
      : user.role === "AUTHOR"
        ? "warning"
        : "default";

  const statusVariant =
    user.status === "active"
      ? "success"
      : user.status === "suspended"
        ? "danger"
        : "default";

  const details = [
    {
      label: "User ID",
      value: user.id,
      icon: Hash,
    },
    {
      label: "Full Name",
      value: user.name,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: user.email,
      icon: Mail,
    },
  ];

  const joinedDate =
    "createdAt" in user && user.createdAt
      ? new Date(user.createdAt).toLocaleDateString(
          undefined,
          {
            year: "numeric",
            month: "long",
            day: "numeric",
          },
        )
      : "Not available";

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center rounded-2xl bg-[#F8F7F1] px-6 py-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E9EDDF] text-2xl font-bold text-[#5B4632]">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#5B4632]">
          {user.name}
        </h3>

        <p className="mt-1 text-sm text-[#817B6F]">
          {user.email}
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Badge variant={roleVariant}>{user.role}</Badge>
          <Badge variant={statusVariant}>
            {user.status.charAt(0).toUpperCase() +
              user.status.slice(1)}
          </Badge>
        </div>
      </div>

      <div>
        <h4 className="mb-4 text-sm font-semibold text-[#5B4632]">
          Personal Information
        </h4>

        <div className="divide-y divide-[#E8E5D9] rounded-xl border border-[#E8E5D9] bg-white">
          {details.map((detail) => {
            const Icon = detail.icon;

            return (
              <div
                key={detail.label}
                className="flex items-start gap-3 px-4 py-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1F0E8] text-[#7D8D5B]">
                  <Icon size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#817B6F]">
                    {detail.label}
                  </p>

                  <p className="mt-1 break-all text-sm font-medium text-[#5B4632]">
                    {detail.value}
                  </p>
                </div>
              </div>
            );
          })}

          <div className="flex items-start gap-3 px-4 py-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1F0E8] text-[#7D8D5B]">
              <CalendarDays size={18} />
            </div>

            <div>
              <p className="text-xs text-[#817B6F]">
                Joined Date
              </p>

              <p className="mt-1 text-sm font-medium text-[#5B4632]">
                {joinedDate}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 px-4 py-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1F0E8] text-[#7D8D5B]">
              <ShieldCheck size={18} />
            </div>

            <div>
              <p className="text-xs text-[#817B6F]">
                Account Role
              </p>

              <p className="mt-1 text-sm font-medium text-[#5B4632]">
                {user.role}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-[#F8F7F1] p-4">
        <CircleUserRound
          size={18}
          className="shrink-0 text-[#7D8D5B]"
        />

        <p className="text-xs leading-5 text-[#817B6F]">
          User information is displayed in read-only mode.
        </p>
      </div>
    </div>
  );
}
