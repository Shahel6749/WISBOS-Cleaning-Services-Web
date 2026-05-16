import { Phone, EnvelopeSimple, MapPin, Clock, FacebookLogo, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import PageHeader from "@/components/sections/PageHeader";
import ContactForm from "@/components/sections/ContactForm";
import { Card, CardBody } from "@/components/ui/card";
import { BUSINESS } from "@/lib/content";

export const metadata = {
  title: "Contact",
  description:
    "Contact Wisbos Cleaning Services — phone +1 587-837-5937, email wisboscleaningservices@gmail.com, 676R Seton Cir SE, Calgary AB.",
};

export default function ContactPage() {
  const mapsQuery = encodeURIComponent(BUSINESS.address.full);
  const mapsEmbedSrc = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Reach out — we're awake."
        lead="Phone, email, contact form, or social. Whatever's easiest. We answer every channel, around the clock."
      />

      <section className="px-6 md:px-10">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Form column */}
          <div data-reveal className="md:col-span-7">
            <Card>
              <CardBody className="pt-6">
                <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                  Send us a message
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-ink-muted">
                  {`Fill in the form and we'll get back to you within hours — usually faster.`}
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </CardBody>
            </Card>
          </div>

          {/* NAP column */}
          <aside data-reveal data-reveal-delay="120" className="md:col-span-5">
            <h2 className="font-display text-xl font-bold tracking-tight text-ink">
              Or reach us directly
            </h2>
            <ul className="mt-5 grid gap-3">
              <li>
                <a
                  href={`tel:${BUSINESS.phoneDigits}`}
                  className="group flex items-start gap-3 rounded-[14px] border border-line bg-white p-4 transition-[border-color,box-shadow] duration-[220ms] hover:border-primary hover:shadow-[0_8px_24px_-12px_rgba(26,107,90,0.30)]"
                >
                  <Phone className="mt-0.5 h-5 w-5 flex-none text-primary" weight="regular" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] font-mono uppercase tracking-[0.16em] text-ink-dim">Phone</p>
                    <p className="mt-1 font-mono text-[15px] text-ink group-hover:text-primary">
                      {BUSINESS.phoneDisplay}
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="group flex items-start gap-3 rounded-[14px] border border-line bg-white p-4 transition-[border-color,box-shadow] duration-[220ms] hover:border-primary hover:shadow-[0_8px_24px_-12px_rgba(26,107,90,0.30)]"
                >
                  <EnvelopeSimple className="mt-0.5 h-5 w-5 flex-none text-primary" weight="regular" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] font-mono uppercase tracking-[0.16em] text-ink-dim">Email</p>
                    <p className="mt-1 break-all text-[15px] text-ink group-hover:text-primary">
                      {BUSINESS.email}
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-[14px] border border-line bg-white p-4 transition-[border-color,box-shadow] duration-[220ms] hover:border-primary hover:shadow-[0_8px_24px_-12px_rgba(26,107,90,0.30)]"
                >
                  <MapPin className="mt-0.5 h-5 w-5 flex-none text-primary" weight="regular" aria-hidden="true" />
                  <div>
                    <p className="text-[12px] font-mono uppercase tracking-[0.16em] text-ink-dim">Address</p>
                    <p className="mt-1 text-[15px] text-ink group-hover:text-primary">
                      {BUSINESS.address.full}
                    </p>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 rounded-[14px] border border-line bg-white p-4">
                <Clock className="mt-0.5 h-5 w-5 flex-none text-highlight" weight="regular" aria-hidden="true" />
                <div>
                  <p className="text-[12px] font-mono uppercase tracking-[0.16em] text-ink-dim">Hours</p>
                  <p className="mt-1 text-[15px] text-ink">{BUSINESS.hours}</p>
                </div>
              </li>
              <li className="flex items-center gap-3 rounded-[14px] border border-line bg-white p-4">
                <p className="text-[12px] font-mono uppercase tracking-[0.16em] text-ink-dim">Social</p>
                <div className="flex flex-1 justify-end gap-2">
                  <a
                    href={BUSINESS.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-muted hover:border-primary hover:text-primary"
                  >
                    <FacebookLogo className="h-4 w-4" weight="regular" />
                  </a>
                  <a
                    href={BUSINESS.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-muted hover:border-primary hover:text-primary"
                  >
                    <InstagramLogo className="h-4 w-4" weight="regular" />
                  </a>
                </div>
              </li>
            </ul>
          </aside>
        </div>

        {/* Map */}
        <div data-reveal className="mx-auto mt-16 max-w-[1100px]">
          <div className="overflow-hidden rounded-[20px] border border-line shadow-[0_18px_40px_-18px_rgba(26,26,46,0.18)]">
            <iframe
              title={`Map showing ${BUSINESS.name} at ${BUSINESS.address.full}`}
              src={mapsEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[360px] w-full md:h-[420px]"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <div className="h-20 md:h-24" />
    </>
  );
}
