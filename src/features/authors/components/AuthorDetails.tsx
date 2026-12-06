
import {
  UserRound,
  Mail,
  BookOpen,
  CalendarDays,
  Hash,
  ShieldCheck,
} from "lucide-react";

import Badge from "@/components/ui/Badge";
import type { Author } from "@/types";

interface AuthorDetailsProps {
  author: Author;
}

export function AuthorDetails({ author }: AuthorDetailsProps) {
  const details = [
    {
      label: "Author ID",
      value: author.id,
      icon: Hash,
    },
    {
      label: "User ID",
      value: author.userId,
      icon: UserRound,
    },
    {
      label: "Full Name",
      value: author.name,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: author.email,
      icon: Mail,
    },
    {
      label: "Total Books",
      value: String(author.totalBooks),
      icon: BookOpen,
    },
  ];

  const joinedDate = new Date(author.joinedAt).toLocaleDateString(
    undefined,
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center rounded-2xl bg-[#F8F7F1] px-6 py-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E9EDDF] text-2xl font-bold text-[#5B4632]">
          {author.name.charAt(0).toUpperCase()}
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#5B4632]">
          {author.name}
        </h3>

        <p className="mt-1 text-sm text-[#817B6F]">
          {author.email}
        </p>

        <div className="mt-4">
          <Badge
            variant={author.status === "active" ? "success" : "default"}
          >
            {author.status.charAt(0).toUpperCase() +
              author.status.slice(1)}
          </Badge>
        </div>
      </div>

      <div>
        <h4 className="mb-4 text-sm font-semibold text-[#5B4632]">
          Author Information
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
              <p className="text-xs text-[#817B6F]">Joined Date</p>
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
              <p className="text-xs text-[#817B6F]">Account Status</p>
              <p className="mt-1 text-sm font-medium text-[#5B4632]">
                {author.status}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-[#5B4632]">
          Biography
        </h4>

        <div className="rounded-xl border border-[#E8E5D9] bg-white p-4">
          <p className="whitespace-pre-wrap text-sm leading-6 text-[#817B6F]">
            {author.biography || "No biography available."}
          </p>
        </div>
      </div>
    </div>
  );
}
