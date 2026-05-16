import Link from "next/link";
import { Phone, ChatCircleText } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/sections/PageHeader";
import CtaStrip from "@/components/sections/CtaStrip";
import FAQItem from "@/components/sections/FAQItem";
import { Card, CardBody } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BUSINESS, FAQS } from "@/lib/content";

export const metadata = {
  title: "FAQ",
  description:
    "Common questions about Wisbos Cleaning Services in Calgary — booking, pricing, what's included, supplies, pets, recurring schedules, and more.",
};

// FAQPage schema (rich snippet eligible on Google)
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.flatMap((s) =>
    s.items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    }))
  ),
};

export default function FAQPage() {
  // Open the first item of the first section on initial render — gentle nudge
  // that the accordion is expandable.
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHeader
        eyebrow="FAQ"
        title="The questions Calgarians actually ask."
        lead="Booking, pricing, what's included, on-site logistics — all answered. Don't see yours? Call us; we answer 24/7."
      />

      <section className="px-6 md:px-10">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Side rail — section nav */}
          <aside data-reveal className="md:col-span-4">
            <div className="sticky top-32 space-y-6">
              <Card>
                <CardBody className="pt-6">
                  <h2 className="font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-ink-dim">
                    Jump to
                  </h2>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {FAQS.map((s, i) => (
                      <li key={s.section}>
                        <a
                          href={`#${slug(s.section)}`}
                          className="group inline-flex items-center gap-2 text-[14px] text-ink-muted transition-colors duration-[220ms] hover:text-primary"
                        >
                          <span className="font-mono text-[11px] text-primary">
                            0{i + 1}
                          </span>
                          {s.section}
                        </a>
                      </li>
                    ))}
                  </ul>
                </CardBody>
              </Card>

              <Card>
                <CardBody className="pt-6">
                  <ChatCircleText
                    className="h-6 w-6 text-primary"
                    weight="regular"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-[16px] font-semibold tracking-tight text-ink">
                    Still curious?
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted">
                    {`If your question isn't here, calling is the fastest way. We answer 24/7.`}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <Button asChild variant="primary" size="default" className="w-full">
                      <a href={`tel:${BUSINESS.phoneDigits}`}>
                        <Phone className="h-4 w-4" weight="regular" aria-hidden="true" />
                        <span className="font-mono">{BUSINESS.phoneDisplay}</span>
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="default" className="w-full">
                      <Link href="/contact">Send a message</Link>
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </div>
          </aside>

          {/* Main accordion column */}
          <div className="md:col-span-8">
            <div className="space-y-12">
              {FAQS.map((s, sIdx) => (
                <section
                  key={s.section}
                  id={slug(s.section)}
                  className="scroll-mt-32"
                  data-reveal
                >
                  <div className="mb-2 flex items-center gap-3">
                    <Badge variant="primary">0{sIdx + 1}</Badge>
                    <h2 className="font-display text-[clamp(1.4rem,2.6vw,1.8rem)] font-bold leading-[1.15] tracking-tight text-ink">
                      {s.section}
                    </h2>
                  </div>
                  <ul className="mt-4 list-none">
                    {s.items.map((item, i) => (
                      <FAQItem
                        key={item.q}
                        q={item.q}
                        a={item.a}
                        defaultOpen={sIdx === 0 && i === 0}
                      />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaStrip
        title="Ready to book?"
        subtitle="You've read the answers. Lock in your slot — we'll handle the rest."
      />
    </>
  );
}

function slug(s) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
