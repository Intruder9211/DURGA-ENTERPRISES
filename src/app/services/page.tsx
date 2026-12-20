import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Printer } from "lucide-react";
import { services } from "@/data/services";
import { categories } from "@/data/catalog";
import { company } from "@/data/company";
import { ServicesExtraContent } from "@/components/services/ServicesExtraContent";

export const metadata: Metadata = {
  title: "Printing Services",
  description:
    `Explore all ${services.length} printing, box, corrugated carton and paper cup manufacturing services at Durga Printing Press, Greater Noida.`,
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero matching Home Hero */}
      <section className="relative bg-gradient-to-br from-[#343B35] via-[#2b312c] to-[#222522] text-[#F4F0E7] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage: "radial-gradient(rgba(244, 240, 231, 0.07) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#B77B5B]/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="hidden sm:block absolute top-5 left-5 w-4 h-4 border-t border-l border-[#F4F0E7]/25 pointer-events-none" aria-hidden="true" />
        <div className="hidden sm:block absolute top-5 right-5 w-4 h-4 border-t border-r border-[#F4F0E7]/25 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8D0C1]">
              {company.name} • Capabilities
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] leading-tight">
              Commercial &amp; Job-Work Printing Services
            </h1>
            <p className="text-base text-[#F4F0E7]/80 max-w-xl leading-relaxed">
              From sheet-fed offset runs and corporate stationery to custom packaging boxes, die-cut labels, and urgent digital prints—crafted with precision in Greater Noida.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/categories/${c.slug}`}
                  className="px-3 py-1.5 rounded-full border border-[#F4F0E7]/25 text-xs font-semibold text-[#F4F0E7] hover:border-[#B77B5B] hover:bg-[#B77B5B]/20 transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#F4F0E7]/15 shadow-2xl">
              <Image
                src="/assets/client/multicolor-press.webp"
                alt="Multi-colour offset printing press"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s) => (
            <div
              key={s.slug}
              className="group bg-[#FFFFFF] border border-[#E4DED2] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row md:flex-col lg:flex-row gap-5 hover:border-[#343B35] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative w-full sm:w-48 h-48 sm:h-auto md:w-full md:h-48 lg:w-48 lg:h-auto rounded-xl overflow-hidden bg-[#F4F0E7] shrink-0">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between flex-1 min-w-0 space-y-4 py-1">
                <div>
                  <div className="flex items-center gap-2 text-[#B77B5B] mb-1.5">
                    <Printer className="w-4 h-4" />
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      {s.categoryName}
                    </span>
                  </div>
                  <h2 className="font-heading text-xl font-bold text-[#222522]">
                    {s.name}
                  </h2>
                  <p className="text-sm text-[#77766F] mt-2 leading-relaxed">
                    {s.description}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {s.benefits.slice(0, 2).map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs text-[#222522]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B77B5B] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#E4DED2] flex items-center justify-between">
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-xs font-bold text-[#343B35] hover:text-[#B77B5B] inline-flex items-center gap-1"
                  >
                    View Specifications <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/contact"
                    className="text-xs font-semibold text-[#B77B5B] hover:underline"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ServicesExtraContent />
    </div>
  );
}
