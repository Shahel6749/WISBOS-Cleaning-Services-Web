import Image from "next/image";
import Link from "next/link";
import { Phone, EnvelopeSimple, MapPin, Clock, FacebookLogo, InstagramLogo } from "@phosphor-icons/react/dist/ssr";
import { BUSINESS, NAV_LINKS, SERVICES } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line bg-surface/60">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand col */}
          <div className="md:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label={`${BUSINESS.name} — home`}
            >
              <Image
                src="/logo/wordmark-large.svg"
                alt={`${BUSINESS.name} logo`}
                width={400}
                height={100}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-[15px] leading-[1.65] text-ink-muted">
              Detail-oriented house cleaning, available around the clock in Calgary, Alberta. Owner-operated by Wisdom Chindaeminike.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Wisbos on Facebook"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-muted transition-colors duration-[220ms] hover:border-primary hover:text-primary"
              >
                <FacebookLogo className="h-4 w-4" weight="regular" />
              </a>
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Wisbos on Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-muted transition-colors duration-[220ms] hover:border-primary hover:text-primary"
              >
                <InstagramLogo className="h-4 w-4" weight="regular" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h4 className="font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-ink-dim">
              Site
            </h4>
            <ul className="mt-4 flex flex-col gap-2 text-[14px]">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-ink-muted transition-colors duration-[220ms] hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/book"
                  className="text-ink-muted transition-colors duration-[220ms] hover:text-primary"
                >
                  Book
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h4 className="font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-ink-dim">
              Services
            </h4>
            <ul className="mt-4 flex flex-col gap-2 text-[14px]">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-ink-muted transition-colors duration-[220ms] hover:text-primary"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-ink-dim">
              Contact
            </h4>
            <ul className="mt-4 flex flex-col gap-3 text-[14px]">
              <li className="flex items-start gap-2.5 text-ink-muted">
                <Phone className="mt-0.5 h-4 w-4 flex-none text-primary" weight="regular" aria-hidden="true" />
                <a
                  href={`tel:${BUSINESS.phoneDigits}`}
                  className="font-mono transition-colors duration-[220ms] hover:text-primary"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-ink-muted">
                <EnvelopeSimple
                  className="mt-0.5 h-4 w-4 flex-none text-primary"
                  weight="regular"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-all transition-colors duration-[220ms] hover:text-primary"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-ink-muted">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-primary" weight="regular" aria-hidden="true" />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.address.full)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-[220ms] hover:text-primary"
                >
                  {BUSINESS.address.full}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-ink-muted">
                <Clock className="mt-0.5 h-4 w-4 flex-none text-highlight" weight="regular" aria-hidden="true" />
                {BUSINESS.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start gap-3 border-t border-line pt-6 text-[12px] text-ink-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>
            5.0★ on Google · Calgary, AB · CASL-compliant forms · WCAG 2.1 AA
          </p>
        </div>
      </div>
    </footer>
  );
}
