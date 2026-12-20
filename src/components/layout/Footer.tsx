import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ShieldCheck, Landmark, Phone, Mail } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { categories } from "@/data/catalog";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#343B35] to-[#222522] text-[#F4F0E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <Image
            src="/assets/logo/logo-footer.webp"
            alt={`${company.name} logo`}
            width={220}
            height={135}
            className="h-16 sm:h-20 w-auto object-contain"
          />
          <p className="text-sm text-[#F4F0E7]/80 leading-relaxed">
            {company.aboutSummary}
          </p>
          <div className="space-y-2 text-xs text-[#F4F0E7]/75 pt-2">
            <p className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#B77B5B] shrink-0" />
              <span>GSTIN: {company.gstNumber} ({company.gstYear})</span>
            </p>
            <p className="flex items-center gap-2">
              <Landmark className="w-4 h-4 text-[#B77B5B] shrink-0" />
              <span>Banker: {company.banker}</span>
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#D8D0C1] mb-4">
            Company
          </h3>
          <ul className="space-y-2.5 text-sm text-[#F4F0E7]/80">
            <li><Link href="/about" className="hover:text-[#FFFFFF]">About Us</Link></li>
            <li><Link href="/process" className="hover:text-[#FFFFFF]">Printing Process</Link></li>
            <li><Link href="/quality" className="hover:text-[#FFFFFF]">Quality &amp; Finishing</Link></li>
            <li><Link href="/portfolio" className="hover:text-[#FFFFFF]">Our Work</Link></li>
            <li><Link href="/industries" className="hover:text-[#FFFFFF]">Industries Served</Link></li>
            <li><Link href="/faq" className="hover:text-[#FFFFFF]">FAQs</Link></li>
          </ul>
        </div>

        {/* Services & Categories */}
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#D8D0C1] mb-4">
            Services
          </h3>
          <ul className="space-y-2 text-sm text-[#F4F0E7]/80">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-[#FFFFFF]">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/categories" className="text-[#B77B5B] font-semibold hover:underline">
                All Categories ({categories.length}) →
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#D8D0C1] mb-4">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-[#F4F0E7]/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#B77B5B] shrink-0 mt-0.5" />
              <a
                href={company.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF]"
              >
                {company.location.fullAddress}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#B77B5B] shrink-0 mt-0.5" />
              <span className="flex flex-col gap-1">
                {company.contact.phones.map((p) => (
                  <a key={p.href} href={p.href} className="hover:text-[#FFFFFF]">
                    {p.display}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#B77B5B] shrink-0" />
              <a href={`mailto:${company.contact.email}`} className="hover:text-[#FFFFFF]">
                {company.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#F4F0E7]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F4F0E7]/70">
          <p>© {year} {company.legalName}. All Rights Reserved.</p>
          <p>
            Built with ❤️ by{" "}
            <a
              href="https://clownbros.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4F0E7] font-semibold hover:text-[#B77B5B] underline underline-offset-2 transition-colors"
            >
              Clownbros
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#FFFFFF]">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[#FFFFFF]">Terms &amp; Conditions</Link>
            <Link href="/sitemap" className="hover:text-[#FFFFFF]">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
