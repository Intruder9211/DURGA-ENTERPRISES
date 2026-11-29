import type { Metadata } from "next";
import { faqs } from "@/data/catalog";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Frequently asked questions about printing services at Durga Printing Press.",
};

export default function FaqPage() {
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
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B77B5B]">
            FAQ
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] mt-2">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-[#F4F0E7]/80 mt-3">
            Hover or tap any question below to view answers on artwork setup, turnaround, and GST billing.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <FaqAccordion items={faqs} />
      </section>
    </div>
  );
}
