
import { Loader2 } from "lucide-react";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  fullScreen?: boolean;
}

const sizeStyles = {
  sm: 18,
  md: 28,
  lg: 40,
};

export default function Loader({
  size = "md",
  text = "Loading...",
  fullScreen = false,
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-[60vh] w-full" : "py-8"
      }`}
    >
      <Loader2
        size={sizeStyles[size]}
        className="animate-spin text-[#7D8D5B]"
      />

      {text && (
        <p className="text-sm text-[#817B6F]">{text}</p>
      )}

      <span className="sr-only">{text}</span>
    </div>
  );
}
