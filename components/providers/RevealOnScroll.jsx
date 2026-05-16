"use client";

import { useEffect } from "react";

/**
 * RevealOnScroll — sets data-revealed="true" on elements with [data-reveal]
 * once they enter the viewport. Pure IntersectionObserver, no animation library.
 * Pairs with the CSS rules in globals.css.
 *
 * Re-runs on route changes via a MutationObserver fallback so SPA-style
 * navigations pick up newly-rendered nodes.
 */
export default function RevealOnScroll({ children }) {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const reveal = (el) => {
      if (reduced) {
        el.setAttribute("data-revealed", "true");
        return;
      }
      // small stagger if data-reveal-delay is set
      const delay = parseInt(el.getAttribute("data-reveal-delay") || "0", 10);
      window.setTimeout(() => el.setAttribute("data-revealed", "true"), delay);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "-60px 0px -60px 0px", threshold: 0.05 }
    );

    const observe = () => {
      document
        .querySelectorAll("[data-reveal]:not([data-revealed])")
        .forEach((el) => io.observe(el));
    };
    observe();

    // Watch DOM mutations so client-routed pages reveal too
    const mo = new MutationObserver(() => observe());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return children;
}
