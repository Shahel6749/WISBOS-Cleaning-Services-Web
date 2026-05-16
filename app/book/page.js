import { Phone, Clock, ShieldCheck, Star } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/sections/PageHeader";
import BookingForm from "@/components/sections/BookingForm";
import { Card, CardBody } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BUSINESS } from "@/lib/content";

export const metadata = {
  title: "Book a Cleaning",
  description:
    "Request a cleaning from Wisbos Cleaning Services in Calgary. Pick your service, date, and time — we'll confirm within hours.",
};

const TRUST = [
  { icon: Star, label: "5.0 ★ on Google" },
  { icon: Clock, label: "Open 24 / 7" },
  { icon: ShieldCheck, label: "Detail-oriented" },
];

export default function BookPage() {
  return (
    <>
      <PageHeader
        eyebrow="Booking"
        title="Pick a time. We'll handle the rest."
        lead="Submit the form and we'll confirm your clean by email and phone — usually within hours, often sooner."
      />

      <section className="px-6 md:px-10">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div data-reveal className="md:col-span-8">
            <Card>
              <CardBody className="pt-6">
                <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                  Booking request
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted">
                  Fields marked * are required.
                </p>
                <div className="mt-6">
                  <BookingForm />
                </div>
              </CardBody>
            </Card>
          </div>

          <aside data-reveal data-reveal-delay="120" className="md:col-span-4">
            <div className="sticky top-32 space-y-6">
              {/* Trust card */}
              <Card>
                <CardBody className="pt-6">
                  <h3 className="font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-ink-dim">
                    Why book Wisbos
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {TRUST.map((t) => {
                      const Icon = t.icon;
                      return (
                        <li
                          key={t.label}
                          className="flex items-center gap-2.5 text-[14px] text-ink-muted"
                        >
                          <Icon className="h-4 w-4 text-primary" weight="regular" aria-hidden="true" />
                          {t.label}
                        </li>
                      );
                    })}
                  </ul>
                </CardBody>
              </Card>

              {/* Direct call */}
              <Card>
                <CardBody className="pt-6">
                  <h3 className="font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-ink-dim">
                    Prefer to talk?
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.6] text-ink-muted">
                    Same-day requests are easiest by phone. We answer 24 hours.
                  </p>
                  <Button asChild variant="primary" size="default" className="mt-4 w-full">
                    <a href={`tel:${BUSINESS.phoneDigits}`}>
                      <Phone className="h-4 w-4" weight="regular" aria-hidden="true" />
                      <span className="font-mono">{BUSINESS.phoneDisplay}</span>
                    </a>
                  </Button>
                </CardBody>
              </Card>

              {/* What happens next */}
              <Card>
                <CardBody className="pt-6">
                  <h3 className="font-display text-[15px] font-semibold uppercase tracking-[0.14em] text-ink-dim">
                    What happens next
                  </h3>
                  <ol className="mt-4 space-y-3 text-[14px] text-ink-muted">
                    <li className="flex gap-3">
                      <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-primary text-[11px] font-mono font-semibold text-white">
                        1
                      </span>
                      We confirm your slot by email + phone.
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-primary text-[11px] font-mono font-semibold text-white">
                        2
                      </span>
                      You get a fair quote upfront — no surprises.
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-primary text-[11px] font-mono font-semibold text-white">
                        3
                      </span>
                      We arrive on time and leave the place spotless.
                    </li>
                  </ol>
                </CardBody>
              </Card>
            </div>
          </aside>
        </div>
      </section>

      <div className="h-20 md:h-28" />
    </>
  );
}
