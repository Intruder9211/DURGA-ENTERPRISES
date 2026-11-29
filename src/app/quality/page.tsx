import type { Metadata } from "next";
import { AnimatedQualityCards } from "@/components/quality/AnimatedQualityCards";

export const metadata: Metadata = {
  title: "Quality & Finishing",
  description: "Quality standards and finishing capabilities at Durga Printing Press.",
};

export default function QualityPage() {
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
            QUALITY &amp; FINISHING
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] mt-2">
            Attention to Detail on Every Sheet
          </h1>
          <p className="text-base text-[#F4F0E7]/80 mt-3 max-w-2xl">
            From pre-press colour checks to final guillotine trimming, lamination, and binding—every job is inspected before dispatch.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <AnimatedQualityCards />
      </section>
    </div>
  );
}
