import type { Metadata } from "next";
import { MapPin, Phone, Mail, ShieldCheck, Navigation } from "lucide-react";
import { company } from "@/data/company";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${company.legalName} in ${company.location.fullAddress}.`,
};

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#343B35] via-[#2b312c] to-[#222522] text-[#F4F0E7] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage: "radial-gradient(rgba(244, 240, 231, 0.07) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B77B5B]">
            CONTACT US
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] mt-2">
            Discuss Your Printing &amp; Packaging Requirement
          </h1>
          <p className="text-base text-[#F4F0E7]/80 mt-3 max-w-2xl">
            {company.contact.responsePromise}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 bg-[#343B35] text-[#F4F0E7] p-6 sm:p-8 rounded-2xl space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
                DIRECT CONTACT
              </p>
              <h2 className="font-heading text-2xl font-bold text-[#FFFFFF] mt-1">
                {company.name}
              </h2>
            </div>

            <div className="space-y-4 text-sm text-[#F4F0E7]/85">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#B77B5B] shrink-0 mt-0.5" />
                <span>{company.location.fullAddress}</span>
              </p>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#B77B5B] shrink-0 mt-0.5" />
                <ul className="space-y-1.5" aria-label="Phone numbers">
                  {company.contact.phones.map((p) => (
                    <li key={p.href}>
                      <span className="sr-only">Mobile: </span>
                      <a href={p.href} className="font-semibold text-[#FFFFFF] hover:text-[#B77B5B]">
                        {p.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#B77B5B] shrink-0" />
                <a href={`mailto:${company.contact.email}`} className="hover:text-[#FFFFFF]">
                  {company.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#B77B5B] shrink-0" />
                <span className="font-mono text-xs">GSTIN: {company.gstNumber}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="bg-[#FFFFFF] border border-[#E4DED2] rounded-2xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">OUR LOCATION</p>
              <h2 className="font-heading text-2xl font-bold text-[#222522] mt-1">Visit Our Press</h2>
            </div>
            <address className="not-italic flex items-start gap-3 text-sm text-[#343B35] leading-relaxed">
              <MapPin className="w-5 h-5 text-[#B77B5B] shrink-0 mt-0.5" />
              <span>
                <span className="block font-semibold text-[#222522]">{company.legalName}</span>
                {company.location.fullAddress}
              </span>
            </address>
            <a
              href={company.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#343B35] text-[#F4F0E7] px-6 py-3 text-sm font-semibold rounded-xl hover:bg-[#B77B5B] transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
            </a>
          </div>
          <div className="lg:col-span-7 min-h-[300px] bg-[#F4F0E7]">
            <iframe
              title={`Map showing ${company.name} location`}
              src={company.location.mapsEmbedUrl}
              className="w-full h-full min-h-[300px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
