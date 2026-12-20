import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Printer } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { products, industries, portfolioItems, processStages, faqs } from "@/data/catalog";
import { FaqAccordion } from "@/components/home/FaqAccordion";
import { AnimatedWorkflow } from "@/components/home/AnimatedWorkflow";

export default function HomePage() {
  return (
    <div>
      {/* 01. HERO */}
      <section className="relative bg-gradient-to-br from-[#343B35] via-[#2b312c] to-[#222522] text-[#F4F0E7] overflow-hidden">
        {/* Subtle halftone dot texture */}
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage: "radial-gradient(rgba(244, 240, 231, 0.07) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
          aria-hidden="true"
        />
        {/* Warm Terracotta ambient glow behind hero visual */}
        <div
          className="absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#B77B5B]/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        {/* Subtle print crop marks in corners */}
        <div className="hidden sm:block absolute top-6 left-6 w-5 h-5 border-t border-l border-[#F4F0E7]/25 pointer-events-none" aria-hidden="true" />
        <div className="hidden sm:block absolute top-6 right-6 w-5 h-5 border-t border-r border-[#F4F0E7]/25 pointer-events-none" aria-hidden="true" />
        <div className="hidden sm:block absolute bottom-6 left-6 w-5 h-5 border-b border-l border-[#F4F0E7]/25 pointer-events-none" aria-hidden="true" />
        <div className="hidden sm:block absolute bottom-6 right-6 w-5 h-5 border-b border-r border-[#F4F0E7]/25 pointer-events-none" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8D0C1]">
              {company.legalName} • Since {company.established}
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight text-[#FFFFFF]">
              WE TURN IDEAS INTO PRINT THAT SPEAKS.
            </h1>
            <p className="text-base sm:text-lg text-[#F4F0E7]/80 max-w-xl leading-relaxed">
              Thoughtfully crafted printing solutions in Greater Noida, where quality materials and precision production bring your ideas to life.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-[#B77B5B] text-[#FFFFFF] px-6 py-3.5 text-sm font-semibold rounded-sm hover:bg-[#a1694b] transition-colors"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#F4F0E7]/35 text-[#F4F0E7] px-6 py-3.5 text-sm font-semibold rounded-sm hover:border-[#FFFFFF] transition-colors"
              >
                Discuss Your Requirement
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3]">
              <Image
                src="/assets/client/hero-torn-press.webp"
                alt="Commercial offset printing press at Durga Printing Press"
                fill
                priority
                className="object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 02. BRAND STATEMENT */}
      <section className="bg-gradient-to-r from-[#F4F0E7] via-[#ECE5D8] to-[#F4F0E7] border-b border-[#E4DED2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
            THE ART OF PRINT
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#222522] mt-2 leading-tight">
            MORE THAN PRINT. A CRAFT OF PRECISION.
          </h2>
          <p className="mt-4 text-base text-[#77766F] leading-relaxed">
            {company.aboutSummary} From commercial offset runs and corporate stationery to custom packaging boxes and die-cut labels, every sheet is produced with care.
          </p>
        </div>
        </div>
      </section>

      {/* 03. PRINTING CAPABILITIES */}
      <section className="bg-[#FFFFFF]/70 border-b border-[#E4DED2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
              CAPABILITIES
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#222522] mt-1">
              Our Printing Services
            </h2>
          </div>
          <Link href="/services" className="text-sm font-semibold text-[#343B35] hover:text-[#B77B5B] flex items-center gap-1">
            View All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="torn-grid grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group torn-card bg-[#FFFFFF] border border-[#E4DED2] overflow-hidden flex flex-col justify-between hover:border-[#B77B5B] transition-colors shadow-md"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#D8D0C1] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 sm:p-5">
                  <div className="flex items-center gap-1.5 text-[#B77B5B] mb-1.5">
                    <Printer className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider truncate">{s.categoryName}</span>
                  </div>
                  <h3 className="font-heading text-sm sm:text-lg font-bold text-[#222522] group-hover:text-[#B77B5B] transition-colors leading-snug">
                    {s.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#77766F] mt-1.5 line-clamp-2 leading-relaxed">
                    {s.shortDesc}
                  </p>
                </div>
              </div>
              <div className="px-3 sm:px-5 pb-3 sm:pb-4 text-[11px] sm:text-xs font-semibold text-[#343B35] flex items-center gap-1 group-hover:text-[#B77B5B]">
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>

      {/* 04. ABOUT DURGA (STICKY EDITORIAL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#E4DED2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
              ABOUT DURGA PRINTING PRESS
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#222522]">
              Established in {company.established}. Serving Greater Noida &amp; NCR.
            </h2>
            <p className="text-sm text-[#77766F] leading-relaxed">
              {company.aboutSummary}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#343B35] text-[#F4F0E7] px-5 py-2.5 text-sm font-semibold rounded-sm hover:bg-[#B77B5B] transition-colors"
            >
              <span>Read Company Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-[#E4DED2]">
              <Image
                src="/assets/client/multicolor-press.webp"
                alt="Multi-colour offset press at Durga Printing Press"
                fill
                className="object-cover"
              />
            </div>
            {company.aboutExtended.map((para, i) => (
              <p key={i} className="text-base text-[#222522]/85 leading-relaxed">
                {para}
              </p>
            ))}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-[#FFFFFF] border border-[#E4DED2] p-4 rounded-sm">
                <p className="text-xs text-[#77766F]">Legal Status</p>
                <p className="font-heading font-bold text-[#222522] mt-1">{company.legalStatus}</p>
              </div>
              <div className="bg-[#FFFFFF] border border-[#E4DED2] p-4 rounded-sm">
                <p className="text-xs text-[#77766F]">GSTIN ({company.gstYear})</p>
                <p className="font-mono text-xs font-bold text-[#222522] mt-1">{company.gstNumber}</p>
              </div>
              <div className="bg-[#FFFFFF] border border-[#E4DED2] p-4 rounded-sm">
                <p className="text-xs text-[#77766F]">Banker</p>
                <p className="font-heading font-bold text-[#222522] mt-1">{company.banker}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. PRODUCT COLLECTION */}
      <section className="bg-[#D8D0C1]/35 border-b border-[#E4DED2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
              PRODUCT COLLECTION
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#222522] mt-1">
              Featured Print Products
            </h2>
          </div>
          <Link href="/products" className="text-sm font-semibold text-[#343B35] hover:text-[#B77B5B] flex items-center gap-1">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {products.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group relative rounded-2xl overflow-hidden border border-[#E4DED2] bg-[#222522] aspect-[4/5] sm:aspect-[4/3] block hover:border-[#B77B5B] hover:shadow-2xl transition-all duration-300"
            >
              <Image
                src={p.image}
                alt={p.imageAlt}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#222522]/95 via-[#222522]/40 to-transparent transition-opacity duration-300 group-hover:from-[#343B35]/95"
                aria-hidden="true"
              />
              {/* Top category pill */}
              <span className="absolute top-2.5 left-2.5 right-2.5 sm:right-auto truncate px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#F4F0E7]/90 text-[#222522] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm text-center sm:text-left">
                {p.categoryName}
              </span>
              {/* Bottom content */}
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 text-[#F4F0E7] transform transition-transform duration-300 group-hover:-translate-y-1">
                <h3 className="font-heading text-sm sm:text-lg font-bold text-[#FFFFFF] leading-snug">
                  {p.name}
                </h3>
                <p className="hidden sm:block text-xs text-[#F4F0E7]/75 mt-1 line-clamp-2">
                  {p.shortDesc}
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B77B5B] mt-2 transition-transform duration-300 group-hover:translate-x-1">
                  View Product <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>

      {/* 06. WHY DURGA PRINTING PRESS */}
      <section className="bg-gradient-to-r from-[#343B35] via-[#3d453e] to-[#222522] text-[#F4F0E7] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
              WHY DURGA PRINTING PRESS
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#FFFFFF] mt-2">
              Dependable Commercial &amp; Job-Work Printing
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {company.strengths.map((s) => (
              <div key={s} className="border border-[#F4F0E7]/15 bg-[#222522]/40 p-5 rounded-sm">
                <CheckCircle2 className="w-5 h-5 text-[#B77B5B] mb-3" />
                <p className="font-heading font-semibold text-sm text-[#FFFFFF]">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07. PRINTING PROCESS */}
      <section className="bg-[#FFFFFF]/80 border-b border-[#E4DED2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
            WORKFLOW (ILLUSTRATIVE)
          </p>
          <h2 className="font-heading text-3xl font-bold text-[#222522] mt-1">
            How Your Print Job Moves Through Our Press
          </h2>
        </div>
        <AnimatedWorkflow stages={processStages} />
        </div>
      </section>

      {/* 08. PORTFOLIO PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 border-b border-[#E4DED2]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
              OUR WORK &amp; MACHINERY
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222522] mt-1">
              Press Floor &amp; Print Showcase
            </h2>
          </div>
          <Link href="/portfolio" className="text-sm font-semibold text-[#343B35] hover:text-[#B77B5B] inline-flex items-center gap-1 shrink-0">
            View Portfolio <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6">
          {portfolioItems.slice(0, 3).map((item, idx) => (
            <figure
              key={item.slug}
              className={`group relative rounded-xl overflow-hidden aspect-[4/3] bg-[#D8D0C1] cursor-pointer ${
                idx === 2 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <figcaption className="absolute inset-0 bg-gradient-to-t from-[#222522]/95 via-[#343B35]/65 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5">
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#B77B5B] translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {item.category}
                </span>
                <h3 className="font-heading text-sm sm:text-lg font-bold text-[#FFFFFF] mt-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {item.title}
                </h3>
                <p className="hidden sm:block text-xs text-[#F4F0E7]/80 mt-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 09. INDUSTRIES WE SERVE */}
      <section className="bg-[#D8D0C1]/30 border-b border-[#E4DED2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
            INDUSTRIES
          </p>
          <h2 className="font-heading text-3xl font-bold text-[#222522] mt-1">
            Industries We Serve
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-[#D8D0C1] block"
            >
              <Image
                src={ind.image}
                alt={ind.name}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#222522]/95 via-[#343B35]/65 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5">
                <h3 className="font-heading text-sm sm:text-lg font-bold text-[#FFFFFF] translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {ind.name}
                </h3>
                <p className="hidden sm:block text-xs text-[#F4F0E7]/80 mt-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {ind.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="bg-[#FFFFFF]/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
            FAQ
          </p>
          <h2 className="font-heading text-3xl font-bold text-[#222522] mt-1">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="bg-gradient-to-b from-[#F4F0E7] to-[#D8D0C1]/70 border-t border-[#E4DED2] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#222522]">
            LET&apos;S MAKE SOMETHING WORTH PRINTING.
          </h2>
          <p className="text-base text-[#77766F]">
            {company.contact.responsePromise}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/contact"
              className="bg-[#343B35] text-[#F4F0E7] px-6 py-3 text-sm font-semibold rounded-sm hover:bg-[#B77B5B] transition-colors"
            >
              Get a Quote
            </Link>
            <a
              href={company.contact.phoneHref}
              className="border border-[#343B35] text-[#343B35] px-6 py-3 text-sm font-semibold rounded-sm hover:bg-[#343B35] hover:text-[#F4F0E7] transition-colors"
            >
              Call {company.contact.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
