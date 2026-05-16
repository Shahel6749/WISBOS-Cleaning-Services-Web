import Image from "next/image";
import { Phone, EnvelopeSimple, MapPin, Clock, Heart, ShieldCheck, Sparkle } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/sections/PageHeader";
import CtaStrip from "@/components/sections/CtaStrip";
import { Card, CardBody } from "@/components/ui/card";
import { BUSINESS } from "@/lib/content";

export const metadata = {
  title: "About Wisbos Cleaning Services",
  description:
    "Wisbos Cleaning Services is owner-operated by Wisdom Chindaeminike in Calgary, Alberta. Open 24 hours, with a 5.0-star Google rating.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Trust",
    body: "Detail-oriented work and clear communication. We earn the keys to your home by treating it like ours.",
  },
  {
    icon: Sparkle,
    title: "Craft",
    body: "We don't 'kind of' clean. Corners, baseboards, fixtures — we leave a place that feels new.",
  },
  {
    icon: Heart,
    title: "Care",
    body: "We take care of customers the way we'd want to be taken care of. Friendly, fair, and on time.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Owner-operated, detail-obsessed, awake when you need us."
        lead="Wisbos Cleaning Services is run by Wisdom Chindaeminike right here in Calgary. Every booking is overseen by the owner — no franchise fees, no faceless dispatch."
      />

      {/* Owner card */}
      <section className="px-6 md:px-10">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[20px] border border-line shadow-[0_18px_40px_-18px_rgba(26,26,46,0.20)] md:col-span-5 md:aspect-[3/4]">
            <Image
              src="/photos/about.png"
              alt={`${BUSINESS.owner.name}, owner of ${BUSINESS.name}`}
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>

          <div data-reveal data-reveal-delay="120" className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              Founder
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.15] tracking-tight text-ink">
              {BUSINESS.owner.name}
            </h2>
            <p className="mt-2 text-[14px] uppercase tracking-[0.14em] text-ink-dim">
              {BUSINESS.owner.role}
            </p>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.7] text-ink-muted">
              <p>
                {`Wisbos Cleaning Services started with a simple idea: if you're going to clean someone's home, do it the way you'd want yours cleaned. That's still the rule.`}
              </p>
              <p>
                {`Today we serve homeowners, renters, landlords, property managers, and small business owners across Calgary — from quick weekly tidy-ups to full move-out resets and post-renovation deep cleans. We're open 24 hours a day, seven days a week, because Calgary doesn't run on a 9-to-5.`}
              </p>
              <p>
                Every job is overseen personally by Wisdom. Every result has to earn a 5-star review.
              </p>
            </div>

            {/* Quick facts */}
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <li className="flex items-start gap-3 rounded-[12px] border border-line bg-white p-4">
                <Clock className="mt-0.5 h-4 w-4 flex-none text-highlight" weight="regular" aria-hidden="true" />
                <div>
                  <p className="text-[13px] font-medium text-ink">Hours</p>
                  <p className="mt-0.5 text-[13px] text-ink-muted">{BUSINESS.hours}</p>
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-[12px] border border-line bg-white p-4">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-primary" weight="regular" aria-hidden="true" />
                <div>
                  <p className="text-[13px] font-medium text-ink">Studio</p>
                  <p className="mt-0.5 text-[13px] text-ink-muted">{BUSINESS.address.full}</p>
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-[12px] border border-line bg-white p-4">
                <Phone className="mt-0.5 h-4 w-4 flex-none text-primary" weight="regular" aria-hidden="true" />
                <div>
                  <p className="text-[13px] font-medium text-ink">Phone</p>
                  <a href={`tel:${BUSINESS.phoneDigits}`} className="mt-0.5 block font-mono text-[13px] text-ink-muted hover:text-primary">
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 rounded-[12px] border border-line bg-white p-4">
                <EnvelopeSimple className="mt-0.5 h-4 w-4 flex-none text-primary" weight="regular" aria-hidden="true" />
                <div>
                  <p className="text-[13px] font-medium text-ink">Email</p>
                  <a href={`mailto:${BUSINESS.email}`} className="mt-0.5 block break-all text-[13px] text-ink-muted hover:text-primary">
                    {BUSINESS.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mission + Values */}
      <section className="mt-24 border-t border-line bg-surface/50 py-20 md:mt-28">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <div data-reveal className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              Mission
            </p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,4vw,2.6rem)] font-bold leading-[1.1] tracking-tight text-ink">
              Make every space feel cared-for.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-ink-muted">
              {`We believe a clean space changes how a day feels. Our job is to give Calgarians that feeling — every time, around the clock, at a price that's actually fair.`}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <Card key={v.title} data-reveal data-reveal-delay={i * 80}>
                  <CardBody className="pt-6">
                    <Icon className="h-6 w-6 text-primary" weight="regular" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-ink">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted">
                      {v.body}
                    </p>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <CtaStrip
        title="Want to see the difference?"
        subtitle="Book a clean — or call Wisdom directly. We'll figure out exactly what your space needs."
      />
    </>
  );
}
