import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  [
    "inline-flex items-center gap-1.5",
    "rounded-full border px-3 py-1",
    "text-[11px] font-mono uppercase tracking-[0.16em]",
    "transition-colors duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "border-line bg-white text-ink-dim",
        primary:
          "border-primary/30 bg-primary-soft text-primary-pressed",
        accent: "border-accent/30 bg-accent-soft text-accent-pressed",
        highlight:
          "border-highlight/30 bg-highlight-soft text-highlight-pressed",
        dark: "border-ink/85 bg-ink text-white",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <span
      className={cn(badgeVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
