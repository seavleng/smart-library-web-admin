
import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export default function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  id,
  className = "",
  ...props
}: InputProps) {
  const inputId = id ?? props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-medium text-[#5B4632]"
        >
          {label}
          {props.required && (
            <span className="ml-1 text-[#C66B60]">*</span>
          )}
        </label>
      )}

      <div
        className={`flex h-11 w-full items-center gap-2 rounded-[10px] border bg-white px-3 transition-colors focus-within:ring-2 focus-within:ring-[#9FAE77] focus-within:ring-offset-1 ${
          error
            ? "border-[#C66B60]"
            : "border-[#E8E5D9] focus-within:border-[#9FAE77]"
        }`}
      >
        {leftIcon && (
          <span className="shrink-0 text-[#A6A092]">
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          className={`h-full min-w-0 flex-1 bg-transparent text-sm text-[#5B4632] outline-none placeholder:text-[#A6A092] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
          aria-invalid={Boolean(error)}
          {...props}
        />

        {rightIcon && (
          <span className="shrink-0 text-[#A6A092]">
            {rightIcon}
          </span>
        )}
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
