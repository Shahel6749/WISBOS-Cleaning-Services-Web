import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * WISBOS Button — multi-variant, brand-tuned.
 *
 *  primary:   teal #1A6B5A (page-defining CTA)
 *  accent:    red  #E53935 (urgent CTA: Book Now)
 *  highlight: green #4CAF50 (success / secondary)
 *  outline:   border-only on white
 *  ghost:     transparent (nav links)
 *
 *  All variants ship rounded-[12px], 220ms transition (skill: 150-300ms),
 *  scale(0.97) on :active (skillv press feedback), focus ring (a11y).
 */
const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "font-sans text-sm font-medium tracking-tight",
    "rounded-[12px]",
    "select-none whitespace-nowrap cursor-pointer",
    "transition-[transform,background-color,border-color,color,box-shadow]",
    "duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
    "active:scale-[0.97]",
    "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary",
    "disabled:pointer-events-none disabled:opacity-50",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white hover:bg-primary-pressed shadow-[0_8px_20px_-8px_rgba(26,107,90,0.55)] hover:shadow-[0_12px_28px_-10px_rgba(26,107,90,0.70)]",
        accent:
          "bg-accent text-white hover:bg-accent-pressed shadow-[0_8px_20px_-8px_rgba(229,57,53,0.55)] hover:shadow-[0_12px_28px_-10px_rgba(229,57,53,0.70)]",
        highlight:
          "bg-highlight text-white hover:bg-highlight-pressed shadow-[0_8px_20px_-8px_rgba(76,175,80,0.55)]",
        outline:
          "bg-transparent text-ink border border-line-strong hover:border-primary hover:text-primary hover:bg-primary-soft/40",
        ghost:
          "bg-transparent text-ink hover:bg-surface",
        link:
          "bg-transparent text-primary underline-offset-4 hover:underline px-0 h-auto",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-[13px]",
        lg: "h-12 px-7 text-[15px]",
        xl: "h-14 px-8 text-[16px]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
);

const Button = React.forwardRef(function Button(
  { className, variant, size, asChild = false, ...props },
  ref
) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
});

export { Button, buttonVariants };
