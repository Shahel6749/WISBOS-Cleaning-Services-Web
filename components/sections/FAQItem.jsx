"use client";

import { useState, useId } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus } from "@phosphor-icons/react/dist/ssr";

/**
 * Accordion item — controlled, accessible, animated.
 *
 *   • role="button" + aria-expanded + aria-controls per WAI-ARIA disclosure pattern.
 *   • Keyboard: Enter / Space toggles, focus ring visible.
 *   • Framer Motion AnimatePresence + height auto for smooth expand.
 *   • prefers-reduced-motion → instant open/close, no height tween.
 *
 * Library segregation: only Framer Motion here. No GSAP.
 */
export default function FAQItem({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const reduced = useReducedMotion();
  const id = useId();
  const panelId = `faq-panel-${id}`;
  const buttonId = `faq-button-${id}`;

  return (
    <li className="border-t border-line first:border-t-0">
      <h3 className="m-0">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((s) => !s)}
          className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-primary"
        >
          <span className="font-display text-[16px] font-semibold leading-[1.4] tracking-tight text-ink group-hover:text-primary md:text-[18px]">
            {q}
          </span>
          <span
            aria-hidden="true"
            className="mt-1 grid h-7 w-7 flex-none place-items-center rounded-full border border-line bg-white text-ink-muted transition-[transform,border-color,color] duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:border-primary group-hover:text-primary"
            style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          >
            <Plus className="h-3.5 w-3.5" weight="bold" />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            key="content"
            initial={reduced ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? { opacity: 0, height: 0 } : { opacity: 0, height: 0 }}
            transition={{
              duration: reduced ? 0 : 0.34,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-12 text-[15px] leading-[1.7] text-ink-muted md:text-[16px]">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
