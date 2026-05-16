import Link from "next/link";
import { Quotes, GoogleLogo, ArrowUpRight, ArrowBendDownRight } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/sections/PageHeader";
import CtaStrip from "@/components/sections/CtaStrip";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import StarsRow from "@/components/sections/StarsRow";
import { BUSINESS, REVIEWS } from "@/lib/content";

export const metadata = {
  title: "Reviews",
  description:
    "Real reviews from Wisbos Cleaning Services customers in Calgary. 5.0-star Google rating across 6 reviews and growing.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reviews"
        title="A perfect 5.0 — review by review."
        lead={`Every Google review for ${BUSINESS.name} so far has been a 5-star review. Here's what Calgary is saying.`}
      />

      {/* Aggregate rating panel */}
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-[1100px]">
          <div
            data-reveal
            className="flex flex-col items-start gap-6 rounded-[20px] border border-line bg-gradient-to-br from-highlight-soft via-white to-primary-soft p-8 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10"
          >
            <div className="flex items-center gap-5">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-white shadow-[0_8px_24px_-8px_rgba(26,26,46,0.18)] ring-1 ring-line">
                <GoogleLogo className="h-7 w-7" weight="regular" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-[42px] font-extrabold leading-none text-ink">
                    {BUSINESS.rating.value.toFixed(1)}
                  </span>
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-ink-dim">
                    / 5.0
                  </span>
                </div>
                <div className="mt-2">
                  <StarsRow count={5} size={16} label="Five out of five stars" />
                </div>
                <p className="mt-1 text-[13px] text-ink-muted">
                  {`Across ${BUSINESS.rating.count} verified Google reviews · ${REVIEWS.length} shown below`}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg">
                <a href={BUSINESS.social.googleReview} target="_blank" rel="noopener noreferrer">
                  Leave a Google review
                  <ArrowUpRight className="h-4 w-4" weight="regular" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/book">Book a cleaning</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews grid */}
      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1100px]">
          <div data-reveal className="mb-10 flex items-center justify-between">
            <Badge variant="primary">Verified Google Reviews</Badge>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {REVIEWS.map((r, i) => (
              <Card key={r.name} data-reveal data-reveal-delay={i * 60}>
                <CardBody className="pt-6">
                  <div className="flex items-start justify-between gap-4">
                    <StarsRow count={r.rating} size={16} label={`${r.rating} stars`} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-dim">
                      {r.when}
                    </span>
                  </div>

                  <Quotes
                    className="mt-6 h-7 w-7 text-primary-soft"
                    weight="fill"
                    aria-hidden="true"
                  />
                  <p className="mt-2 text-[16px] leading-[1.65] text-ink-muted">
                    {r.text}
                  </p>

                  {/* Owner reply */}
                  {r.ownerReply && (
                    <div className="mt-5 rounded-[12px] border border-primary/20 bg-primary-soft/60 p-4">
                      <div className="flex items-center gap-2">
                        <ArrowBendDownRight
                          className="h-3.5 w-3.5 text-primary"
                          weight="bold"
                          aria-hidden="true"
                        />
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary-pressed">
                          Reply from owner · {r.ownerReply.when}
                        </p>
                      </div>
                      <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted">
                        {r.ownerReply.text}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <div>
                      <p className="font-display text-[15px] font-semibold text-ink">
                        {r.name}
                      </p>
                      {r.reviewerStats && (
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-dim">
                          {r.reviewerStats}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-dim">
                      <GoogleLogo className="h-3 w-3" weight="regular" aria-hidden="true" />
                      Google
                    </span>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          <p data-reveal className="mt-10 text-center text-[14px] text-ink-dim">
            {`More reviews continue to come in on Google. Help us keep the streak — leave one after your clean.`}
          </p>
        </div>
      </section>

      <CtaStrip
        title="Be our next 5-star review."
        subtitle="Book a cleaning today and see why Calgary keeps writing back."
      />
    </>
  );
}
