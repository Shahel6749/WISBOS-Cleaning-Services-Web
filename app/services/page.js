import Link from "next/link";
import Image from "next/image";
import { CheckCircle, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/sections/PageHeader";
import CtaStrip from "@/components/sections/CtaStrip";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SERVICES } from "@/lib/content";

export const metadata = {
  title: "Services",
  description:
    "Residential, move-in/out, deep, and commercial cleaning by Wisbos Cleaning Services in Calgary. Detail-oriented work, available 24/7.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Cleaning that goes beyond the surface."
        lead="Choose the type of clean you need — or call us and we'll talk through it. Every booking is custom-fit, every result earns a 5-star review."
      />

      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-[1100px]">
          {SERVICES.map((s, i) => {
            const reverse = i % 2 === 1;
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="grid scroll-mt-32 grid-cols-1 items-center gap-10 border-t border-line py-16 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-12"
              >
                <div
                  data-reveal
                  className={`relative aspect-[4/3] overflow-hidden rounded-[20px] border border-line shadow-[0_18px_40px_-18px_rgba(26,26,46,0.18)] md:col-span-6 ${
                    reverse ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div
                  data-reveal
                  data-reveal-delay="120"
                  className={`md:col-span-6 ${reverse ? "md:order-1" : ""}`}
                >
                  <Badge variant="primary">0{i + 1} · Service</Badge>
                  <h2 className="mt-4 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.1] tracking-tight text-ink">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.7] text-ink-muted">
                    {s.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {s.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-ink-muted"
                      >
                        <CheckCircle
                          className="mt-0.5 h-4 w-4 flex-none text-highlight"
                          weight="fill"
                          aria-hidden="true"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Button asChild variant="accent" size="default">
                      <Link href={`/book?service=${s.slug}`}>
                        Get a quote
                        <ArrowUpRight className="h-4 w-4" weight="regular" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="ghost" size="default">
                      <Link href="/contact">Ask a question</Link>
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaStrip
        title="Not sure which service fits?"
        subtitle="Tell us about your space — we'll recommend the right scope and a fair price."
      />
    </>
  );
}
