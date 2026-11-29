import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/catalog";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse printing categories at Durga Printing Press.",
};

export default function CategoriesPage() {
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
            CATEGORIES
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] mt-2">
            Printing Categories
          </h1>
          <p className="text-base text-[#F4F0E7]/80 mt-3 max-w-2xl">
            Explore our four core printing verticals—from commercial offset and corporate stationery to packaging boxes and quick-turnaround digital runs.
          </p>
        </div>
      </section>

      {/* Numbered Editorial Category Strips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        {categories.map((c, idx) => {
          const count = services.filter((s) => s.categorySlug === c.slug).length;
          return (
            <Link
              key={c.slug}
              href={`/categories/${c.slug}`}
              className="group bg-[#FFFFFF] border border-[#E4DED2] rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 hover:border-[#343B35] hover:shadow-xl transition-all duration-300"
            >
              <span className="hidden md:block font-mono text-3xl font-bold text-[#D8D0C1] group-hover:text-[#B77B5B] transition-colors shrink-0 w-14">
                0{idx + 1}
              </span>

              <div className="relative w-full sm:w-52 h-44 sm:h-36 rounded-xl overflow-hidden bg-[#F4F0E7] shrink-0">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex-1 space-y-2 text-center sm:text-left">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F4F0E7] text-[#B77B5B] text-[10px] font-bold uppercase tracking-wider">
                  {count} {count === 1 ? "Service" : "Services"}
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#222522] group-hover:text-[#343B35]">
                  {c.name}
                </h2>
                <p className="text-sm text-[#77766F] max-w-xl">{c.description}</p>
              </div>

              <span className="inline-flex items-center gap-2 bg-[#F4F0E7] text-[#343B35] px-4 py-2.5 rounded-full text-xs font-bold group-hover:bg-[#343B35] group-hover:text-[#F4F0E7] transition-colors shrink-0">
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
