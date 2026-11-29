import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description: company.aboutSummary,
};

export default function AboutPage() {
  return (
    <div>
      {/* Centered Hero with Background Image */}
      <section className="relative text-[#F4F0E7] overflow-hidden">
        <Image
          src="/assets/client/offset-press.webp"
          alt="Durga Printing Press facility"
          fill
          priority
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#222522]/90 via-[#343B35]/85 to-[#222522]/92"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B77B5B]">
            ABOUT US • SINCE {company.established}
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] leading-tight">
            {company.legalName}
          </h1>
          <p className="text-base sm:text-lg text-[#F4F0E7]/85 leading-relaxed max-w-2xl mx-auto">
            {company.aboutSummary}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/services"
              className="bg-[#B77B5B] text-[#FFFFFF] px-6 py-3 text-sm font-semibold rounded-sm hover:bg-[#a1694b] transition-colors"
            >
              Explore Services →
            </Link>
            <Link
              href="/contact"
              className="border border-[#F4F0E7]/35 text-[#F4F0E7] px-6 py-3 text-sm font-semibold rounded-sm hover:border-[#FFFFFF]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Company Story & Credentials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          {company.aboutExtended.map((p, i) => (
            <p key={i} className="text-base text-[#222522]/85 leading-relaxed">
              {p}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-[#FFFFFF] border border-[#E4DED2] p-5 sm:p-6 rounded-2xl hover:border-[#343B35] hover:-translate-y-1 transition-all duration-200">
            <p className="text-xs text-[#77766F]">Established</p>
            <p className="font-heading text-2xl sm:text-3xl font-bold text-[#222522] mt-1">
              {company.established}
            </p>
          </div>
          <div className="bg-[#FFFFFF] border border-[#E4DED2] p-5 sm:p-6 rounded-2xl hover:border-[#343B35] hover:-translate-y-1 transition-all duration-200">
            <p className="text-xs text-[#77766F]">Legal Status</p>
            <p className="font-heading text-xl sm:text-2xl font-bold text-[#222522] mt-1">
              {company.legalStatus}
            </p>
          </div>
          <div className="bg-[#FFFFFF] border border-[#E4DED2] p-5 sm:p-6 rounded-2xl hover:border-[#343B35] hover:-translate-y-1 transition-all duration-200">
            <p className="text-xs text-[#77766F]">GSTIN ({company.gstYear})</p>
            <p className="font-mono text-xs sm:text-sm font-bold text-[#222522] mt-2 break-all">
              {company.gstNumber}
            </p>
          </div>
          <div className="bg-[#FFFFFF] border border-[#E4DED2] p-5 sm:p-6 rounded-2xl hover:border-[#343B35] hover:-translate-y-1 transition-all duration-200">
            <p className="text-xs text-[#77766F]">Banker</p>
            <p className="font-heading text-lg sm:text-xl font-bold text-[#222522] mt-1">
              {company.banker}
            </p>
          </div>
        </div>

        {/* Strengths + CTA */}
        <div className="bg-gradient-to-r from-[#343B35] to-[#222522] text-[#F4F0E7] p-8 sm:p-10 rounded-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
              Why Clients Work With Us
            </h2>
            <div className="flex flex-wrap gap-3 pt-1">
              {company.strengths.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-2 bg-[#222522]/60 border border-[#F4F0E7]/15 px-3.5 py-2 rounded-full text-xs font-semibold text-[#F4F0E7]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#B77B5B]" />
                  <span>{s}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#B77B5B] text-[#FFFFFF] px-6 py-3.5 text-sm font-semibold rounded-sm hover:bg-[#a1694b] transition-colors"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
