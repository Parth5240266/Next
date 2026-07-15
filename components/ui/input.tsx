import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: "editorial" | "dash";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, variant = "editorial", ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
    const base =
      variant === "dash"
        ? "border-dash-border bg-dash-surface text-dash-text placeholder:text-dash-muted focus:border-zinc-400"
        : "border-editorial-border bg-editorial-surface text-editorial-text placeholder:text-editorial-muted focus:border-editorial-accent";

    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-editorial-text">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            "w-full rounded-lg border px-3 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-editorial-accent/20",
            base,
            error && "border-red-500",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";
