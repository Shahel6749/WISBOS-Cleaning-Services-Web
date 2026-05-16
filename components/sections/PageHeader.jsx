import { Badge } from "@/components/ui/badge";

/**
 * PageHeader — top of every internal page.
 * Asymmetric, mono-eyebrow + display H1 + lead paragraph.
 */
export default function PageHeader({ eyebrow, title, lead }) {
  return (
    <section className="relative pt-32 pb-12 md:pt-40 md:pb-16">
      <div className="mx-auto max-w-[1100px] px-6 md:px-10">
        {eyebrow && (
          <div data-reveal>
            <Badge variant="primary">{eyebrow}</Badge>
          </div>
        )}
        <h1
          data-reveal
          data-reveal-delay="80"
          className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-tight text-ink"
        >
          {title}
        </h1>
        {lead && (
          <p
            data-reveal
            data-reveal-delay="160"
            className="mt-5 max-w-2xl text-[16px] leading-[1.65] text-ink-muted md:text-[17px]"
          >
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
