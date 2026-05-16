/**
 * Single source of truth for content.
 * Keep page copy + NAP + service catalog + reviews here so a non-developer
 * can edit one file (FR: maintainability — PRD §6).
 */

export const BUSINESS = {
  name: "Wisbos Cleaning Services",
  shortName: "Wisbos",
  tagline: "Detail-oriented house cleaning, around the clock in Calgary.",
  owner: {
    name: "Wisdom Chindaeminike",
    role: "Owner & Lead Cleaner",
  },
  phone: "+1 587-837-5937",
  phoneDigits: "+15878375937",
  phoneDisplay: "(587) 837-5937",
  email: "wisboscleaningservices@gmail.com",
  hours: "Open 24 hours · 7 days a week",
  rating: { value: 5.0, count: 6 },
  address: {
    street: "676R Seton Cir SE",
    city: "Calgary",
    region: "AB",
    postalCode: "T3M 3C6",
    country: "CA",
    full: "676R Seton Cir SE, Calgary, AB T3M 3C6, Canada",
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61583860980109",
    instagram: "https://www.instagram.com/wisbos_cleaningservices/",
    googleReview:
      "https://www.google.com/maps/place/WISBOSCLEANINGSERVICES/@50.8645198,-113.9554846,17z/data=!4m8!3m7!1s0x53719d2f96996bcd:0x70db5096590f997f!8m2!3d50.8645198!4d-113.9554846!9m1!1b1!16s%2Fg%2F11mrq4nkrc?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Reviews", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    slug: "residential",
    title: "Residential Cleaning",
    short: "Regular and one-time cleans for homes and apartments.",
    description:
      "Recurring weekly, bi-weekly, or one-time cleans for occupied homes and apartments. Kitchens, bathrooms, living areas, bedrooms — wiped, vacuumed, mopped, and detailed.",
    bullets: [
      "Kitchens, bathrooms, bedrooms, living areas",
      "Vacuum + mop all floors",
      "Dusting, surface wipe-down, fingerprint cleanup",
      "Trash + recycling out, fresh linens optional",
    ],
    image: "/photos/residential.jpg",
  },
  {
    slug: "move-in-out",
    title: "Move-in / Move-out Cleaning",
    short: "Spotless turnover cleans for renters, owners, and landlords.",
    description:
      "Complete turnover cleans so your old place leaves a great impression — and your new one feels like home. Inside cabinets, appliances, baseboards, fixtures.",
    bullets: [
      "Inside fridge, oven, microwave, cabinets",
      "Baseboards, light switches, door frames",
      "All bathrooms detailed",
      "Floors steamed or mopped",
    ],
    image: "/photos/move-in-out.jpg",
  },
  {
    slug: "deep-clean",
    title: "Deep Cleaning",
    short: "Heavy-duty restoration for spaces that need a reset.",
    description:
      "When a regular clean isn't enough. Built-up grime, hard water, neglected corners, post-renovation dust — a full reset done right.",
    bullets: [
      "Hard water, soap scum, lime descaling",
      "Inside cupboards and drawers",
      "Window tracks, blinds, vents",
      "Post-renovation dust removal",
    ],
    image: "/photos/deep-clean.jpg",
  },
  {
    slug: "commercial",
    title: "Commercial Cleaning",
    short: "Offices, retail, and small-business cleans on your schedule.",
    description:
      "After-hours or daytime cleans for small offices, clinics, salons, and retail. We work around your hours since we're open 24/7.",
    bullets: [
      "After-hours or daytime cleans",
      "Restrooms, kitchenettes, common areas",
      "Floor care + vacuuming",
      "Customisable recurring schedules",
    ],
    image: "/photos/commercial.jpg",
  },
];

export const REVIEWS = [
  {
    name: "Olorunfemi David",
    when: "5 months ago",
    reviewerStats: "7 reviews · 3 photos",
    rating: 5,
    text: "Remarkably exceptional service! Highly detailed in execution of its cleaning services. Trust me you won't regret contracting your cleaning needs to this merchant.",
    ownerReply: {
      when: "5 months ago",
      text: "Thank you David, we appreciate your kind words.",
    },
  },
  {
    name: "Richard Akaigwe",
    when: "5 months ago",
    reviewerStats: "3 reviews",
    rating: 5,
    text: "WISBOS Cleaning Services did an amazing job with my move-out clean in Calgary. They made my 2-bed apartment look spotless, and the price was very affordable. Really happy with their service. Highly recommended.",
    ownerReply: {
      when: "5 months ago",
      text: "Thank you Richard for the kind words. We look forward to working for you again.",
    },
  },
  {
    name: "Obinna Emmanuel",
    when: "5 months ago",
    reviewerStats: "1 review",
    rating: 5,
    text: "Very good company. They are very professional.",
    ownerReply: {
      when: "5 months ago",
      text: "Thank you, we appreciate it.",
    },
  },
  {
    name: "Tunji Quadri",
    when: "5 months ago",
    reviewerStats: "2 reviews",
    rating: 5,
    text: "Job well done. No complaints.",
    ownerReply: {
      when: "5 months ago",
      text: "Thank you Quadri, it was a pleasure working for you.",
    },
  },
  {
    name: "Zoxech",
    when: "5 months ago",
    reviewerStats: "1 review",
    rating: 5,
    text: "They know their job well.",
    ownerReply: {
      when: "5 months ago",
      text: "We appreciate you, thanks for doing business with us.",
    },
  },
  {
    name: "Alain Henry T.",
    when: "1 month ago",
    reviewerStats: "11 reviews",
    rating: 5,
    text: "Excellent and professional services. Thank you.",
    ownerReply: {
      when: "1 month ago",
      text: "Thank you Alain, we are glad to serve you anytime.",
    },
  },
];

export const FAQS = [
  {
    section: "Booking & scheduling",
    items: [
      {
        q: "How quickly can you come?",
        a: "We're open 24 hours, so same-day cleans are usually possible. The fastest way to lock in a slot is to call us directly at (587) 837-5937. For non-urgent jobs, the booking form is great — we reply within hours.",
      },
      {
        q: "How far in advance should I book a move-out clean?",
        a: "For move-out cleans we recommend booking at least 2–3 days ahead so we can give your unit the time it deserves. Last-minute bookings are still possible — just call.",
      },
      {
        q: "Can I set up a recurring clean?",
        a: "Yes. Most of our residential clients are weekly, bi-weekly, or monthly. Pick your frequency on the booking form and we'll lock in a regular slot.",
      },
      {
        q: "What if I need to cancel or reschedule?",
        a: "Just give us a call as soon as you know — same number, 24/7. We don't charge for cancellations, but we appreciate as much notice as possible so we can offer the slot to someone else.",
      },
    ],
  },
  {
    section: "Pricing",
    items: [
      {
        q: "How is pricing calculated?",
        a: "Pricing depends on the type of clean, the size of the space, and how often we visit. Recurring cleans cost less per visit than one-time deep cleans. Submit the booking form or call us — you'll get a fair quote upfront, no surprises.",
      },
      {
        q: "Do you charge a flat rate or hourly?",
        a: "We give you a flat-rate quote before we start. You'll know the price up front, not at the end.",
      },
      {
        q: "Do you offer discounts for recurring clients?",
        a: "Yes. Weekly and bi-weekly clients pay less per visit than one-time bookings. Ask when we quote you.",
      },
    ],
  },
  {
    section: "What's included",
    items: [
      {
        q: "What does a standard residential clean include?",
        a: "Kitchens, bathrooms, bedrooms, and living areas — vacuumed, mopped, surfaces wiped, fixtures cleaned, trash and recycling out. Specifics depend on your space; we'll walk through it on the first visit.",
      },
      {
        q: "Do you bring your own supplies?",
        a: "Yes — we bring everything we need. If you'd prefer we use products you already have (eco, fragrance-free, pet-safe), just let us know.",
      },
      {
        q: "Do you do laundry, dishes, or inside the fridge / oven?",
        a: "Inside fridge, oven, and cabinets is standard for move-in/out and deep cleans. For recurring residential cleans those add-ons are available — just mention them in the booking notes.",
      },
      {
        q: "Do you handle post-renovation dust?",
        a: "Yes. That falls under our deep clean service. Post-reno dust gets everywhere — we wipe walls, baseboards, vents, blinds, and inside cupboards.",
      },
    ],
  },
  {
    section: "On-site",
    items: [
      {
        q: "Do I need to be home during the clean?",
        a: "No — most of our clients give us a key, code, or buzzer instructions. Whatever you're comfortable with works.",
      },
      {
        q: "Are you good with pets?",
        a: "Very. Just let us know in the booking notes so we can plan around them — and we won't open doors that should stay closed.",
      },
      {
        q: "What about parking?",
        a: "Free street parking or a brief loading zone is fine. If your building requires guest parking arrangements, mention it in the booking notes so we can sort it ahead of time.",
      },
    ],
  },
  {
    section: "Trust & safety",
    items: [
      {
        q: "Are you bonded and insured?",
        a: "Yes. We carry liability insurance and treat your space the way we'd want ours treated.",
      },
      {
        q: "Who actually comes to clean?",
        a: "Wisbos is owner-operated by Wisdom Chindaeminike — every job is overseen by the owner, not a faceless dispatcher.",
      },
      {
        q: "What if I'm not happy with the result?",
        a: "Tell us. Every Google review we've earned is a 5-star review and we want to keep that streak. If something's off, we'll come back and make it right.",
      },
    ],
  },
];

export const VALUE_PROPS = [
  {
    title: "5.0★ on Google",
    body: "Every single review is a 5-star review. Detail-oriented, dependable, professional.",
  },
  {
    title: "Open 24/7",
    body: "Day shift, night shift, weekend turnover — book whatever fits your life.",
  },
  {
    title: "Calgary local",
    body: "Owner-operated by Wisdom Chindaeminike. Real person, fair price, no surprises.",
  },
];
