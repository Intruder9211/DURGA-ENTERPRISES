import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight, Phone } from "lucide-react";
import { products } from "@/data/catalog";
import { company } from "@/data/company";

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return { title: "Product Not Found" };
  return { title: p.name, description: p.shortDesc };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((x) => x.slug === slug);
  if (!product) notFound();

  const waUrl = `https://wa.me/${company.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${company.name}, I would like a quote for ${product.name}.`
  )}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <nav className="text-xs text-[#77766F] mb-6">
        <Link href="/" className="hover:text-[#B77B5B]">Home</Link> /{" "}
        <Link href="/products" className="hover:text-[#B77B5B]">Products</Link> /{" "}
        <span className="text-[#222522] font-semibold">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Product Image */}
        <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E4DED2] shadow-md bg-[#FFFFFF]">
          <Image src={product.image} alt={product.imageAlt} fill priority className="object-cover" />
        </div>

        {/* Right: Redesigned Product Showcase Card */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DED2] rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-[#E4DED2] pb-5 space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-[#F4F0E7] text-[#B77B5B] text-[11px] font-bold uppercase tracking-wider">
              {product.categoryName}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#222522]">
              {product.name}
            </h1>
            <p className="text-base text-[#77766F] leading-relaxed">
              {product.description}
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#343B35] mb-3">
              Specifications &amp; Options
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.specifications.map((sp) => (
                <div
                  key={sp}
                  className="group flex items-center gap-2.5 bg-[#F4F0E7]/70 px-4 py-3 rounded-xl border border-[#E4DED2] hover:bg-[#343B35] hover:border-[#343B35] transition-colors cursor-default"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#B77B5B] shrink-0" />
                  <span className="text-sm font-medium text-[#222522] group-hover:text-[#F4F0E7] transition-colors">
                    {sp}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#343B35] text-[#F4F0E7] px-6 py-3 text-sm font-semibold rounded-sm hover:bg-[#B77B5B] transition-colors"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#343B35] text-[#343B35] px-6 py-3 text-sm font-semibold rounded-sm hover:bg-[#343B35] hover:text-[#F4F0E7] transition-colors"
            >
              WhatsApp Enquiry
            </a>
            <a
              href={company.contact.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#77766F] hover:text-[#222522] ml-auto"
            >
              <Phone className="w-4 h-4 text-[#B77B5B]" />
              <span>{company.contact.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
