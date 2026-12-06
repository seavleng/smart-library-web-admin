
import type { TextareaHTMLAttributes } from "react";

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export default function Textarea({
  label,
  error,
  helperText,
  id,
  className = "",
  rows = 4,
  ...props
}: TextareaProps) {
  const textareaId = id ?? props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-2 block text-sm font-medium text-[#5B4632]"
        >
          {label}
          {props.required && (
            <span className="ml-1 text-[#C66B60]">*</span>
          )}
        </label>
      )}

      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={Boolean(error)}
        className={`w-full resize-y rounded-[10px] border bg-white px-3 py-2.5 text-sm text-[#5B4632] outline-none transition-colors placeholder:text-[#A6A092] focus:border-[#9FAE77] focus:ring-2 focus:ring-[#9FAE77] focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? "border-[#C66B60]" : "border-[#E8E5D9]"
        } ${className}`}
        {...props}
      />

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
