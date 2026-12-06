
import type { HTMLAttributes, ReactNode } from "react";

type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "outline";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-[#F1F0E8] text-[#5B4632]",
  success: "bg-[#E9EDDF] text-[#6F8D62]",
  warning: "bg-[#F8F2E5] text-[#966F35]",
  danger: "bg-[#FCEBE9] text-[#C66B60]",
  info: "bg-[#EAF0F3] text-[#7895A6]",
  outline: "border border-[#E8E5D9] bg-white text-[#5B4632]",
};

export default function Badge({
  variant = "default",
  children,
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
