"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { List, X, Phone } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import MagneticLink from "./MagneticLink";
import { BUSINESS, NAV_LINKS } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close drawer when route changes. Setting state in this effect is the
  // intended pattern for syncing UI to external (router) state.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  // lock scroll while drawer open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-30">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <nav
          className="glass-panel mt-4 flex items-center justify-between rounded-[18px] px-4 py-3 md:px-5"
          aria-label="Primary"
        >
          {/* Brand mark */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label={`${BUSINESS.name} — home`}
          >
            <Image
              src="/logo/wordmark.svg"
              alt={`${BUSINESS.name} logo`}
              width={250}
              height={100}
              priority
              className="h-9 w-auto md:h-10"
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <MagneticLink href={link.href}>{link.label}</MagneticLink>
              </li>
            ))}
          </ul>

          {/* Right actions — desktop */}
          <div className="hidden items-center gap-2 md:flex">
            <Button asChild variant="ghost" size="sm" className="gap-1.5">
              <a href={`tel:${BUSINESS.phoneDigits}`} aria-label={`Call ${BUSINESS.phoneDisplay}`}>
                <Phone className="h-4 w-4 text-primary" weight="regular" aria-hidden="true" />
                <span className="font-mono text-[12px] tracking-tight">
                  {BUSINESS.phoneDisplay}
                </span>
              </a>
            </Button>
            <Button asChild variant="accent" size="sm">
              <Link href="/book">Book Now</Link>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((s) => !s)}
            className="grid h-10 w-10 place-items-center rounded-md text-ink hover:bg-surface md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" weight="bold" /> : <List className="h-5 w-5" weight="bold" />}
          </button>
        </nav>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-20 bg-white/95 backdrop-blur-sm md:hidden"
            style={{ top: 0, paddingTop: 88 }}
          >
            <div className="px-6 pb-10 pt-4">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.04 + i * 0.04,
                      duration: 0.3,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      className="block py-3 font-display text-2xl font-semibold text-ink hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <Button asChild variant="accent" size="lg">
                  <Link href="/book">Book a Cleaning</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={`tel:${BUSINESS.phoneDigits}`}>
                    <Phone className="h-4 w-4 text-primary" weight="regular" aria-hidden="true" />
                    <span className="font-mono">{BUSINESS.phoneDisplay}</span>
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
