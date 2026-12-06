
import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  placeholder?: string;
  size?: "sm" | "md" | "lg";
}

const sizeStyles = {
  sm: "h-9 text-xs",
  md: "h-11 text-sm",
  lg: "h-12 text-base",
};

export default function Select({
  label,
  error,
  helperText,
  options,
  placeholder = "Select an option",
  size = "md",
  id,
  className = "",
  ...props
}: SelectProps) {
  const selectId = id ?? props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="mb-2 block text-sm font-medium text-[#5B4632]"
        >
          {label}
          {props.required && (
            <span className="ml-1 text-[#C66B60]">*</span>
          )}
        </label>
      )}

      <div className="relative">
        <select
          id={selectId}
          aria-invalid={Boolean(error)}
          className={`w-full appearance-none rounded-[10px] border bg-white px-3 pr-10 text-[#5B4632] outline-none transition-colors focus:border-[#9FAE77] focus:ring-2 focus:ring-[#9FAE77] focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${
            sizeStyles[size]
          } ${
            error ? "border-[#C66B60]" : "border-[#E8E5D9]"
          } ${className}`}
          {...props}
        >
          <option value="">{placeholder}</option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#817B6F]"
        />
      </div>

      {error ? (
        <p className="mt-1.5 text-xs text-[#C66B60]">
          {error}
        </p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-[#817B6F]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
