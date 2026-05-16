"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * MagneticLink — cursor-pulled nav link.
 * Framer Motion useMotionValue/useSpring (never useState — taste-design rule).
 * Active route gets a teal underline.
 * Reduced-motion + touch fall back to plain link.
 */
export default function MagneticLink({ href, children, onClick }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname?.startsWith(href);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handlePointerMove = (e) => {
    if (reducedMotion) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.4);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handleLeave}
      onPointerDown={handleLeave}
      style={{ x: sx, y: sy }}
      className="inline-flex"
    >
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "relative inline-flex h-9 cursor-pointer items-center rounded-md px-3 text-[14px] font-medium transition-colors duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
          active
            ? "text-primary"
            : "text-ink-muted hover:text-ink",
          "[@media(hover:none)]:!translate-x-0 [@media(hover:none)]:!translate-y-0"
        )}
      >
        {children}
        {active && (
          <span
            aria-hidden="true"
            className="absolute -bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-primary"
          />
        )}
      </Link>
    </motion.span>
  );
}
