import type { Metadata } from "next";
import { Manrope, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { SITE_URL } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { ScrollProgress } from "@/components/common/ScrollProgress";
import { BackToTop } from "@/components/common/BackToTop";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic", "normal"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: company.name,
    url: "./",
    images: [{ url: "/assets/logo/logo-original.png", alt: company.name }],
  },
  title: {
    default: `${company.name} | ${company.tagline}`,
    template: `%s | ${company.name}`,
  },
  description: `${company.aboutSummary} Commercial offset, digital printing, calendars, brochures, label stickers, plus box, corrugated box and paper cup manufacturing.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.legalName,
    url: SITE_URL,
    hasMap: company.location.mapsUrl,
    description: company.aboutSummary,
    foundingDate: String(company.established),
    taxID: company.gstNumber,
    telephone: company.contact.phones.map((p) => p.href.replace("tel:", "")),
    email: company.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.location.streetAddress,
      addressLocality: company.location.city,
      postalCode: company.location.postalCode,
      addressRegion: company.location.state,
      addressCountry: company.location.country,
    },
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.shortDesc },
    })),
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable} ${cormorant.variable}`}
    >
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla's cz-shortcut-listen)
          add attributes to <body> before React loads. Only affects this element's own attributes. */}
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col antialiased bg-[#F4F0E7] text-[#222522]"
      >
        <ScrollProgress />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <Footer />
        <MobileBottomNav />
        <FloatingWhatsApp />
        <BackToTop />
      </body>
    </html>
  );
}
