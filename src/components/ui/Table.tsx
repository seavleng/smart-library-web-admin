
import type { ReactNode, TableHTMLAttributes } from "react";

interface TableProps
  extends TableHTMLAttributes<HTMLTableElement> {
  children: ReactNode;
  minWidth?: string;
}

interface TableHeaderProps {
  children: ReactNode;
}

interface TableBodyProps {
  children: ReactNode;
}

interface TableRowProps {
  children: ReactNode;
  className?: string;
}

interface TableHeadProps {
  children: ReactNode;
  className?: string;
}

interface TableCellProps {
  children: ReactNode;
  className?: string;
}

export function Table({
  children,
  minWidth = "700px",
  className = "",
  ...props
}: TableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-[#E8E5D9]">
      <table
        className={`w-full text-left text-sm ${className}`}
        style={{ minWidth }}
        {...props}
      >
        {children}
      </table>
    </div>
  );
}

export function TableHeader({ children }: TableHeaderProps) {
  return (
    <thead className="bg-[#F8F7F1] text-xs uppercase tracking-wider text-[#817B6F]">
      {children}
    </thead>
  );
}

export function TableBody({ children }: TableBodyProps) {
  return <tbody className="divide-y divide-[#E8E5D9] bg-white">{children}</tbody>;
}

export function TableRow({
  children,
  className = "",
}: TableRowProps) {
  return (
    <tr
      className={`transition-colors hover:bg-[#F8F7F1] ${className}`}
    >
      {children}
    </tr>
  );
}

export function TableHead({
  children,
  className = "",
}: TableHeadProps) {
  return (
    <th
      scope="col"
      className={`whitespace-nowrap px-4 py-3 font-semibold ${className}`}
    >
      {children}
    </th>
  );
}

export function TableCell({
  children,
  className = "",
}: TableCellProps) {
  return (
    <td className={`whitespace-nowrap px-4 py-4 text-[#5B4632] ${className}`}>
      {children}
    </td>
  );
}
