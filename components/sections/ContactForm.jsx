"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, PaperPlaneTilt } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select, Label } from "@/components/ui/form";
import { BUSINESS, SERVICES } from "@/lib/content";

/**
 * ContactForm — client form for the Contact page.
 *
 * Phase 1 has no backend (PRD §11), so the form composes a mailto: with the
 * collected fields and opens the user's mail client. Honeypot field guards
 * against bots (PRD §6 spam protection). On successful submit it shows an
 * inline confirmation toast (FR-23).
 */
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    const form = e.target;
    const data = new FormData(form);

    // Honeypot
    if (data.get("website")) {
      // silently drop — bot
      setSubmitted(true);
      form.reset();
      return;
    }

    const name = data.get("name")?.toString().trim();
    const email = data.get("email")?.toString().trim();
    const phone = data.get("phone")?.toString().trim();
    const service = data.get("service")?.toString().trim();
    const message = data.get("message")?.toString().trim();

    if (!name || !email || !message) {
      setError("Please fill in your name, email, and a message.");
      return;
    }

    const subject = `Website inquiry · ${service || "General"} · ${name}`;
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      service ? `Service: ${service}` : null,
      "",
      "Message:",
      message,
    ].filter(Boolean);
    const mailto = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    // Open mail client
    window.location.href = mailto;
    setSubmitted(true);
    form.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
      {/* Honeypot — hidden from real users */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input id="name" name="name" type="text" required autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(587) 555-1234" />
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email *</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>

      <div>
        <Label htmlFor="service">Service type</Label>
        <Select id="service" name="service" defaultValue="">
          <option value="" disabled>
            Choose one (optional)
          </option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other / Not sure yet">Other / Not sure yet</option>
        </Select>
      </div>

      <div>
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="Tell us about your space — square footage, frequency, anything tricky."
          rows={5}
        />
      </div>

      {error && (
        <p className="rounded-md border border-accent/40 bg-accent-soft px-3 py-2 text-[13px] text-accent-pressed">
          {error}
        </p>
      )}

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button type="submit" variant="primary" size="lg">
          Send message
          <PaperPlaneTilt className="h-4 w-4" weight="regular" aria-hidden="true" />
        </Button>
        <p className="text-[12px] text-ink-dim">
          By sending, you consent to be contacted about your inquiry (CASL).
        </p>
      </div>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 rounded-md border border-highlight/40 bg-highlight-soft px-3 py-2 text-[13px] text-highlight-pressed"
          >
            <CheckCircle className="h-4 w-4" weight="fill" aria-hidden="true" />
            Message ready in your mail client. Sending it from there will route to {BUSINESS.email}.
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
