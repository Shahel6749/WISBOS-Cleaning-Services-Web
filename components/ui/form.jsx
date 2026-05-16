import * as React from "react";
import { cn } from "@/lib/utils";

const baseField =
  "w-full rounded-[10px] border border-line-strong bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-dim transition-[border-color,box-shadow] duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(26,107,90,0.15)] disabled:opacity-50";

export const Input = React.forwardRef(function Input(
  { className, type = "text", ...props },
  ref
) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(baseField, "h-11", className)}
      {...props}
    />
  );
});

export const Textarea = React.forwardRef(function Textarea(
  { className, rows = 5, ...props },
  ref
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(baseField, "min-h-[120px] resize-y", className)}
      {...props}
    />
  );
});

export const Select = React.forwardRef(function Select(
  { className, children, ...props },
  ref
) {
  return (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          baseField,
          "h-11 appearance-none pr-10 cursor-pointer",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-dim"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M3 5.5L7 9.5L11 5.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
});

export function Label({ className, children, ...props }) {
  return (
    <label
      className={cn(
        "field-label mb-1.5 block text-[13px] font-medium text-ink-muted",
        className
      )}
      {...props}
    >
      {children}
    </label>
  );
}
