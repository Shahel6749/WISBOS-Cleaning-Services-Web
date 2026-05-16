import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import RevealOnScroll from "@/components/providers/RevealOnScroll";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { BUSINESS, REVIEWS } from "@/lib/content";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = "http://localhost:3000";

export const metadata = {
  title: {
    default: `${BUSINESS.name} — 24/7 House Cleaning in Calgary`,
    template: `%s · ${BUSINESS.name}`,
  },
  description:
    "Wisbos Cleaning Services — detail-oriented house cleaning in Calgary, Alberta. Residential, move-in/out, deep clean, and commercial. Open 24 hours. 5.0-star rated on Google.",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    title: `${BUSINESS.name} — 24/7 House Cleaning in Calgary`,
    description:
      "5.0-star Calgary house cleaning. Residential, move-in/out, deep clean, and commercial. Open 24 hours.",
    type: "website",
    locale: "en_CA",
    siteName: BUSINESS.name,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HouseCleaningService",
  name: BUSINESS.name,
  image: `${SITE_URL}/photos/hero.jpg`,
  url: SITE_URL,
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.region,
    postalCode: BUSINESS.address.postalCode,
    addressCountry: BUSINESS.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 50.8896,
    longitude: -113.9614,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "6",
  },
  review: REVIEWS.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.name },
    reviewRating: {
      "@type": "Rating",
      ratingValue: String(r.rating),
      bestRating: "5",
    },
    reviewBody: r.text,
    publisher: { "@type": "Organization", name: "Google" },
  })),
  sameAs: [BUSINESS.social.facebook, BUSINESS.social.instagram],
  priceRange: "$$",
  areaServed: { "@type": "City", name: "Calgary" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="bg-bg text-ink min-h-[100dvh] antialiased">
        <SmoothScroll>
          <RevealOnScroll>
            <Nav />
            <main className="min-h-[100dvh]">{children}</main>
            <Footer />
          </RevealOnScroll>
        </SmoothScroll>
      </body>
    </html>
  );
}
