import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse printing products from Durga Printing Press: calendars, boxes, brochures, and pamphlets.",
};

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="border-b border-[#E4DED2] pb-6 mb-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">PRODUCTS</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#222522] mt-2">
          Print Product Catalogue
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            className="group bg-[#FFFFFF] border border-[#E4DED2] rounded-sm overflow-hidden hover:border-[#B77B5B] transition-colors"
          >
            <div className="relative aspect-[16/10] bg-[#D8D0C1]">
              <Image src={p.image} alt={p.imageAlt} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B77B5B]">{p.categoryName}</p>
              <h2 className="font-heading text-lg font-bold text-[#222522] mt-1">{p.name}</h2>
              <p className="text-xs text-[#77766F] mt-1.5">{p.shortDesc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
