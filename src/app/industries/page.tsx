import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { industries } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Industries served by Durga Printing Press in Greater Noida and NCR.",
};

export default function IndustriesPage() {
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
            INDUSTRIES
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] mt-2">
            Industries We Serve
          </h1>
          <p className="text-base text-[#F4F0E7]/80 mt-3 max-w-2xl">
            Tailored commercial, packaging, and job-work printing for manufacturing units, retail brands, and institutions across Greater Noida and NCR.
          </p>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {industries.map((ind, idx) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group bg-[#FFFFFF] border border-[#E4DED2] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#343B35] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#D8D0C1] overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={ind.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#343B35]/90 text-[#F4F0E7] font-mono text-[10px] font-bold">
                    0{idx + 1}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h2 className="font-heading text-xl font-bold text-[#222522] group-hover:text-[#B77B5B] transition-colors">
                    {ind.name}
                  </h2>
                  <p className="text-sm text-[#77766F] leading-relaxed">{ind.description}</p>
                  <ul className="space-y-1.5 pt-2">
                    {ind.needs.map((n) => (
                      <li key={n} className="flex items-center gap-2 text-xs text-[#222522]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B77B5B] shrink-0" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-6 pb-5 pt-3 border-t border-[#E4DED2] text-xs font-bold text-[#343B35] inline-flex items-center gap-1 group-hover:text-[#B77B5B]">
                <span>Explore Sector</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-[#343B35] to-[#222522] text-[#F4F0E7] p-8 sm:p-10 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#FFFFFF]">
              Looking for a custom industry print solution?
            </h2>
            <p className="text-sm text-[#F4F0E7]/80 mt-1">
              Share your specifications and get a tailored quote.
            </p>
          </div>
          <Link
            href="/contact"
            className="bg-[#B77B5B] text-[#FFFFFF] px-6 py-3 text-sm font-semibold rounded-sm hover:bg-[#a1694b] transition-colors shrink-0"
          >
            Request a Quote →
          </Link>
        </div>
      </section>
    </div>
  );
}
