
import type { InputHTMLAttributes } from "react";

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
  error?: string;
}

export default function Checkbox({
  label,
  description,
  error,
  id,
  className = "",
  ...props
}: CheckboxProps) {
  const checkboxId = id ?? props.name;

  return (
    <div className="w-full">
      <label
        htmlFor={checkboxId}
        className="flex cursor-pointer items-start gap-3"
      >
        <input
          id={checkboxId}
          type="checkbox"
          aria-invalid={Boolean(error)}
          className={`mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#D6D2B0] accent-[#7D8D5B] focus:ring-2 focus:ring-[#9FAE77] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
          {...props}
        />

        {(label || description) && (
          <span className="min-w-0">
            {label && (
              <span className="block text-sm font-medium text-[#5B4632]">
                {label}
              </span>
            )}

            {description && (
              <span className="mt-1 block text-xs leading-5 text-[#817B6F]">
                {description}
              </span>
            )}
          </span>
        )}
      </label>

      {error && (
        <p className="mt-1.5 text-xs text-[#C66B60]">
          {error}
        </p>
      )}
    </div>
  );
}
