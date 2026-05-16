"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, PaperPlaneTilt } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select, Label } from "@/components/ui/form";
import { BUSINESS, SERVICES } from "@/lib/content";

/**
 * BookingForm — multi-field booking request form (PRD FR-21).
 *
 * Captures: Name, Phone, Email, Service Required, Preferred Date/Time, Address, Notes.
 * Form opens user's mail client with pre-filled email to BUSINESS.email (Phase 1
 * has no backend per PRD §11). Honeypot for spam.
 */
function BookingFormInner() {
  const searchParams = useSearchParams();
  const preselect = searchParams.get("service") || "";
  const preselectTitle =
    SERVICES.find((s) => s.slug === preselect)?.title || "";

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    const form = e.target;
    const data = new FormData(form);
    if (data.get("website")) {
      // honeypot — silently drop
      setSubmitted(true);
      form.reset();
      return;
    }

    const name = data.get("name")?.toString().trim();
    const phone = data.get("phone")?.toString().trim();
    const email = data.get("email")?.toString().trim();
    const service = data.get("service")?.toString().trim();
    const date = data.get("date")?.toString().trim();
    const time = data.get("time")?.toString().trim();
    const address = data.get("address")?.toString().trim();
    const frequency = data.get("frequency")?.toString().trim();
    const sqft = data.get("sqft")?.toString().trim();
    const notes = data.get("notes")?.toString().trim();

    if (!name || !email || !phone || !service || !address) {
      setError("Please fill in name, phone, email, service, and address.");
      return;
    }

    const subject = `Booking request · ${service} · ${name}`;
    const bodyLines = [
      "BOOKING REQUEST",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Service: ${service}`,
      frequency ? `Frequency: ${frequency}` : null,
      `Address: ${address}`,
      sqft ? `Approx. size: ${sqft} sq ft` : null,
      date ? `Preferred date: ${date}` : null,
      time ? `Preferred time: ${time}` : null,
      "",
      notes ? `Notes:\n${notes}` : null,
    ].filter(Boolean);

    const mailto = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    window.location.href = mailto;
    setSubmitted(true);
    form.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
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
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email *</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="service">Service required *</Label>
          <Select id="service" name="service" required defaultValue={preselectTitle}>
            <option value="" disabled>
              Choose a service
            </option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other / Custom">Other / Custom</option>
          </Select>
        </div>
        <div>
          <Label htmlFor="frequency">Frequency</Label>
          <Select id="frequency" name="frequency" defaultValue="">
            <option value="">Choose (optional)</option>
            <option value="One-time">One-time</option>
            <option value="Weekly">Weekly</option>
            <option value="Bi-weekly">Bi-weekly</option>
            <option value="Monthly">Monthly</option>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="address">Service address *</Label>
        <Input
          id="address"
          name="address"
          type="text"
          required
          autoComplete="street-address"
          placeholder="123 Example St SE, Calgary AB"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <Label htmlFor="sqft">Approx. size (sq ft)</Label>
          <Input id="sqft" name="sqft" type="number" inputMode="numeric" min="0" placeholder="e.g. 1200" />
        </div>
        <div>
          <Label htmlFor="date">Preferred date</Label>
          <Input id="date" name="date" type="date" />
        </div>
        <div>
          <Label htmlFor="time">Preferred time</Label>
          <Input id="time" name="time" type="time" />
        </div>
      </div>

      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          name="notes"
          rows={5}
          placeholder="Anything we should know? Pets, parking, key access, special requests..."
        />
      </div>

      {error && (
        <p className="rounded-md border border-accent/40 bg-accent-soft px-3 py-2 text-[13px] text-accent-pressed">
          {error}
        </p>
      )}

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button type="submit" variant="accent" size="lg">
          Request booking
          <PaperPlaneTilt className="h-4 w-4" weight="regular" aria-hidden="true" />
        </Button>
        <p className="text-[12px] text-ink-dim">
          {`We'll confirm via email + phone. By submitting you consent to be contacted (CASL).`}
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
            {`Booking request opened in your mail client. We'll reply within hours.`}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

export default function BookingForm() {
  return (
    <Suspense fallback={<div className="h-[400px]" />}>
      <BookingFormInner />
    </Suspense>
  );
}
