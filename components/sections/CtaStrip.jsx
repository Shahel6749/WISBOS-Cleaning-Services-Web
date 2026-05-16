import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { BUSINESS } from "@/lib/content";

/**
 * CtaStrip — accent-tinted band with primary "Book" + secondary "Call" CTAs.
 * Drop at the end of any page section.
 */
export default function CtaStrip({
  title = "Ready when you are.",
  subtitle = "Book online in under a minute, or call us — we answer 24/7.",
}) {
  return (
    <section className="px-6 md:px-10">
      <div
        data-reveal
        className="mx-auto my-20 max-w-[1100px] overflow-hidden rounded-[24px] border border-line bg-gradient-to-br from-primary-soft via-white to-accent-soft px-6 py-12 md:px-12 md:py-16"
      >
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.1] tracking-tight text-ink">
              {title}
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-[1.6] text-ink-muted md:text-[16px]">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:col-span-5 md:justify-end">
            <Button asChild variant="accent" size="lg" className="group">
              <Link href="/book">
                Book a cleaning
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  weight="regular"
                  aria-hidden="true"
                />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={`tel:${BUSINESS.phoneDigits}`}>
                <Phone className="h-4 w-4 text-primary" weight="regular" aria-hidden="true" />
                <span className="font-mono text-[14px]">{BUSINESS.phoneDisplay}</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
