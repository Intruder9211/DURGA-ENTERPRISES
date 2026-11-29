import type { Metadata } from "next";
import Image from "next/image";
import { portfolioItems } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Our Work & Portfolio",
  description: "Machinery, press floor, and print samples from Durga Printing Press.",
};

export default function PortfolioPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Sticky Title on Mobile */}
      <div className="sticky top-[72px] md:static z-20 bg-[#F4F0E7]/95 backdrop-blur-sm md:bg-transparent border-b border-[#E4DED2] pb-4 sm:pb-6 mb-8 sm:mb-10 pt-2 md:pt-0">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">PORTFOLIO</p>
        <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#222522] mt-1 sm:mt-2">
          Press Floor &amp; Print Showcase
        </h1>
      </div>

      {/* Mobile: Stacked Sticky Cards | Desktop: 3-Column Grid */}
      <div className="flex flex-col gap-6 md:grid md:grid-cols-3 md:gap-6">
        {portfolioItems.map((item, idx) => (
          <figure
            key={item.slug}
            style={{ zIndex: idx + 1 }}
            className="sticky top-[168px] md:relative md:top-auto group rounded-xl overflow-hidden aspect-[4/3] bg-[#D8D0C1] shadow-lg md:shadow-none cursor-pointer"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <figcaption className="absolute inset-0 bg-gradient-to-t from-[#222522]/95 via-[#343B35]/65 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5">
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#B77B5B] md:translate-y-2 md:group-hover:translate-y-0 transition-transform duration-300">
                {item.category}
              </span>
              <h2 className="font-heading text-base sm:text-lg font-bold text-[#FFFFFF] mt-1 md:translate-y-2 md:group-hover:translate-y-0 transition-transform duration-300">
                {item.title}
              </h2>
              <p className="hidden sm:block text-xs text-[#F4F0E7]/80 mt-1 md:translate-y-2 md:group-hover:translate-y-0 transition-transform duration-300">
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
