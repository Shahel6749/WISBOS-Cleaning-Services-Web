import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Card — neutral surface with hairline border + soft tinted shadow on hover.
 */
function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "relative rounded-[18px] border border-line bg-white",
        "transition-[box-shadow,border-color] duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
        "hover:border-line-strong hover:shadow-[0_18px_40px_-18px_rgba(26,26,46,0.18)]",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }) {
  return <div className={cn("p-6 pb-3", className)} {...props} />;
}

function CardBody({ className, ...props }) {
  return <div className={cn("px-6 pb-6", className)} {...props} />;
}

function CardTitle({ className, ...props }) {
  return (
    <h3
      className={cn(
        "font-display text-xl font-semibold tracking-tight text-ink",
        className
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }) {
  return (
    <p
      className={cn(
        "mt-2 text-[15px] leading-[1.6] text-ink-muted",
        className
      )}
      {...props}
    />
  );
}

export { Card, CardHeader, CardBody, CardTitle, CardDescription };
