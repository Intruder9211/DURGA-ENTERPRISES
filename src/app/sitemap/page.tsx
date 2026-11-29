import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import { products } from "@/data/catalog";

export const metadata: Metadata = { title: "Sitemap" };

export default function HtmlSitemapPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <h1 className="font-heading text-3xl font-bold text-[#222522]">Sitemap</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
        <div>
          <h2 className="font-heading font-bold text-[#B77B5B] mb-3">Main Pages</h2>
          <ul className="space-y-2">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/categories">Categories</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/industries">Industries</Link></li>
            <li><Link href="/process">Printing Process</Link></li>
            <li><Link href="/quality">Quality &amp; Finishing</Link></li>
            <li><Link href="/faq">FAQs</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-heading font-bold text-[#B77B5B] mb-3">Services</h2>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-heading font-bold text-[#B77B5B] mb-3">Products</h2>
          <ul className="space-y-2">
            {products.map((p) => (
              <li key={p.slug}><Link href={`/products/${p.slug}`}>{p.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
