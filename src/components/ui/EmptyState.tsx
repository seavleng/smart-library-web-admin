
import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export default function EmptyState({
  title = "No data found",
  description = "There is currently no data to display.",
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[280px] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#D6D2B0] bg-[#F8F7F1] px-6 py-10 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9EDDF] text-[#7D8D5B]">
        {icon ?? <Inbox size={28} strokeWidth={1.7} />}
      </div>

      <h3 className="text-base font-semibold text-[#5B4632]">
        {title}
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-[#817B6F]">
        {description}
      </p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
