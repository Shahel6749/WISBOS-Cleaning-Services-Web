import Link from "next/link";
import Image from "next/image";
import { Phone, ArrowUpRight, Clock, Star, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardBody, CardTitle, CardDescription } from "@/components/ui/card";
import StarsRow from "@/components/sections/StarsRow";
import CtaStrip from "@/components/sections/CtaStrip";
import { BUSINESS, SERVICES, REVIEWS, VALUE_PROPS } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* ─────────────────────── Hero ─────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
        {/* Decorative tinted blob */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-primary-soft blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -right-24 h-[360px] w-[360px] rounded-full bg-accent-soft blur-3xl"
        />

        <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:gap-x-10 md:px-10">
          {/* Copy column */}
          <div className="md:col-span-6 lg:col-span-7">
            <div data-reveal className="flex flex-wrap items-center gap-2">
              <Badge variant="highlight">
                <Star size={11} weight="fill" aria-hidden="true" />
                {BUSINESS.rating.value.toFixed(1)} on Google · {BUSINESS.rating.count} reviews
              </Badge>
              <Badge variant="primary">
                <Clock size={11} weight="regular" aria-hidden="true" />
                Open 24 hours
              </Badge>
            </div>

            <h1
              data-reveal
              data-reveal-delay="80"
              className="mt-6 max-w-2xl font-display text-[clamp(2.2rem,5.6vw,4.2rem)] font-extrabold leading-[1.04] tracking-tight text-ink"
            >
              <span className="block">A cleaner home,</span>
              <span className="block">
                <span className="text-primary">whenever</span>
                {"\u00A0you\u00A0need\u00A0it."}
              </span>
            </h1>

            <p
              data-reveal
              data-reveal-delay="160"
              className="mt-5 max-w-xl text-[16px] leading-[1.65] text-ink-muted md:text-[18px]"
            >
              Wisbos Cleaning Services covers Calgary 24/7 with detail-oriented residential, move-in/out, deep, and commercial cleans. Owner-operated by Wisdom Chindaeminike.
            </p>

            <div
              data-reveal
              data-reveal-delay="240"
              className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
            >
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
              <Button asChild variant="outline" size="lg" className="group">
                <a href={`tel:${BUSINESS.phoneDigits}`} aria-label={`Call ${BUSINESS.phoneDisplay}`}>
                  <Phone className="h-4 w-4 text-primary" weight="regular" aria-hidden="true" />
                  <span className="font-mono text-[14px]">{BUSINESS.phoneDisplay}</span>
                </a>
              </Button>
            </div>

            <ul
              data-reveal
              data-reveal-delay="320"
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] font-mono uppercase tracking-[0.16em] text-ink-dim"
            >
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" weight="regular" aria-hidden="true" />
                Detail-oriented
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-primary" weight="regular" aria-hidden="true" />
                Same-day available
              </li>
              <li>Calgary, AB</li>
            </ul>
          </div>

          {/* Photo column */}
          <div className="relative md:col-span-6 lg:col-span-5">
            <div
              data-reveal
              data-reveal-delay="180"
              className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-line shadow-[0_24px_60px_-24px_rgba(26,26,46,0.25)] md:aspect-[5/6]"
            >
              <Image
                src="/photos/hero.jpg"
                alt="Wisbos Cleaning Services in action — a freshly cleaned Calgary home"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
              {/* Floating review badge */}
              <div
                data-reveal
                data-reveal-delay="320"
                className="absolute bottom-4 left-4 right-4 rounded-[14px] border border-line bg-white/95 p-4 backdrop-blur md:left-auto md:right-4 md:max-w-[280px]"
              >
                <div className="flex items-center gap-2">
                  <StarsRow count={5} size={14} label="Five out of five stars" />
                  <span className="font-mono text-[11px] text-ink-dim">5.0 / 5.0</span>
                </div>
                <p className="mt-2 text-[13px] leading-[1.5] text-ink-muted">
                  &ldquo;Remarkably exceptional service. Highly detailed.&rdquo;
                </p>
                <p className="mt-1 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-dim">
                  — Olorunfemi D., Google Review
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────── Value props (3-up) ─────────────────────── */}
      <section className="border-t border-line bg-surface/50 py-16 md:py-20">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {VALUE_PROPS.map((vp, i) => (
              <div key={vp.title} data-reveal data-reveal-delay={i * 80}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                  0{i + 1}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
                  {vp.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-muted">
                  {vp.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── Services teaser ─────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="flex items-end justify-between gap-6">
            <div data-reveal>
              <Badge variant="primary">Services</Badge>
              <h2 className="mt-4 max-w-xl font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.1] tracking-tight text-ink">
                Cleans that fit your life — not the other way around.
              </h2>
            </div>
            <Button asChild variant="link" className="hidden md:inline-flex">
              <Link href="/services">
                All services
                <ArrowUpRight className="h-4 w-4" weight="regular" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {SERVICES.map((s, i) => (
              <Card key={s.slug} data-reveal data-reveal-delay={i * 80} className="overflow-hidden">
                <Link href={`/services#${s.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden border-b border-line">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-[18px]">{s.title}</CardTitle>
                  </CardHeader>
                  <CardBody>
                    <CardDescription className="text-[14px]">
                      {s.short}
                    </CardDescription>
                    <p className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-primary">
                      Learn more
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-[220ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        weight="regular"
                        aria-hidden="true"
                      />
                    </p>
                  </CardBody>
                </Link>
              </Card>
            ))}
          </div>

          <Button asChild variant="link" className="mt-8 inline-flex md:hidden">
            <Link href="/services">
              All services
              <ArrowUpRight className="h-4 w-4" weight="regular" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      {/* ─────────────────────── Reviews preview ─────────────────────── */}
      <section className="border-t border-line bg-surface/40 py-20 md:py-28">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <div data-reveal className="text-center">
            <Badge variant="highlight">5.0 ★ on Google</Badge>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold leading-[1.1] tracking-tight text-ink">
              Calgary keeps booking us back.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[REVIEWS[0], REVIEWS[1], REVIEWS[5]].map((r, i) => (
              <Card key={r.name} data-reveal data-reveal-delay={i * 80}>
                <CardBody className="pt-6">
                  <StarsRow count={r.rating} size={16} label={`${r.rating} stars`} />
                  <p className="mt-4 text-[15px] leading-[1.6] text-ink-muted">
                    &ldquo;{r.text}&rdquo;
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                    <p className="font-display text-[14px] font-semibold text-ink">{r.name}</p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dim">
                      {r.when}
                    </p>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/testimonials">Read all 6 reviews</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ─────────────────────── FAQ teaser ─────────────────────── */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
            <div data-reveal className="md:col-span-5">
              <Badge variant="primary">FAQ</Badge>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-[1.1] tracking-tight text-ink">
                Quick answers, before you book.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-[1.65] text-ink-muted md:text-[16px]">
                {`Pricing, scheduling, what's included, supplies, pets — the questions Calgarians actually ask. Browse the full list or call us.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild variant="primary" size="default">
                  <Link href="/faq">
                    See all FAQ
                    <ArrowUpRight className="h-4 w-4" weight="regular" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="default">
                  <a href={`tel:${BUSINESS.phoneDigits}`}>
                    <Phone className="h-4 w-4 text-primary" weight="regular" aria-hidden="true" />
                    <span className="font-mono text-[13px]">{BUSINESS.phoneDisplay}</span>
                  </a>
                </Button>
              </div>
            </div>

            <ul data-reveal data-reveal-delay="120" className="md:col-span-7">
              {[
                {
                  q: "How quickly can you come?",
                  a: "Same-day cleans are usually possible. Calling at (587) 837-5937 is the fastest way to lock in a slot — we answer 24/7.",
                },
                {
                  q: "Do you bring your own supplies?",
                  a: "Yes — we bring everything we need. If you'd prefer your own products (eco, pet-safe, fragrance-free), just say so.",
                },
                {
                  q: "Are you bonded and insured?",
                  a: "Yes. We carry liability insurance and treat your space the way we'd want ours treated.",
                },
              ].map((f, i) => (
                <li
                  key={f.q}
                  data-reveal
                  data-reveal-delay={160 + i * 60}
                  className="border-t border-line first:border-t-0"
                >
                  <details className="group py-5">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left transition-colors duration-[220ms] hover:text-primary">
                      <span className="font-display text-[16px] font-semibold leading-[1.4] tracking-tight text-ink group-hover:text-primary md:text-[17px]">
                        {f.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1 grid h-7 w-7 flex-none place-items-center rounded-full border border-line bg-white text-ink-muted transition-transform duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-open:rotate-45 group-open:border-primary group-open:text-primary"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 pr-12 text-[14px] leading-[1.7] text-ink-muted md:text-[15px]">
                      {f.a}
                    </p>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─────────────────────── Final CTA ─────────────────────── */}
      <CtaStrip />
    </>
  );
}
