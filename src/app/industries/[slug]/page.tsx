import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { industries } from "@/data/catalog";
import { services } from "@/data/services";

export async function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = industries.find((x) => x.slug === slug);
  if (!ind) return { title: "Industry Not Found" };
  return { title: ind.name, description: ind.description };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = industries.find((x) => x.slug === slug);
  if (!ind) notFound();

  const relatedServices = services.filter((s) => ind.relatedServices.includes(s.slug));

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
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <nav className="text-xs text-[#D8D0C1]/80">
              <Link href="/" className="hover:text-[#FFFFFF]">Home</Link> /{" "}
              <Link href="/industries" className="hover:text-[#FFFFFF]">Industries</Link> /{" "}
              <span className="text-[#FFFFFF] font-semibold">{ind.name}</span>
            </nav>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
              INDUSTRY SOLUTIONS
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] leading-tight">
              {ind.name}
            </h1>
            <p className="text-base text-[#F4F0E7]/80 max-w-xl leading-relaxed">
              {ind.description}
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#B77B5B] text-[#FFFFFF] px-6 py-3 text-sm font-semibold rounded-sm hover:bg-[#a1694b] transition-colors"
              >
                <span>Request Industry Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#F4F0E7]/15 shadow-2xl">
              <Image src={ind.image} alt={ind.name} fill priority className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Industry Needs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#E4DED2]">
        <div className="bg-[#FFFFFF] border border-[#E4DED2] p-6 sm:p-8 rounded-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
            WHAT WE PRINT FOR THIS SECTOR
          </p>
          <h2 className="font-heading text-2xl font-bold text-[#222522] mt-1 mb-6">
            Key Printing Requirements
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ind.needs.map((n) => (
              <div
                key={n}
                className="group flex items-center gap-3 bg-[#F4F0E7]/70 p-4 rounded-xl border border-[#E4DED2] hover:bg-[#343B35] hover:border-[#343B35] hover:-translate-y-0.5 transition-all duration-200 cursor-default"
              >
                <CheckCircle2 className="w-5 h-5 text-[#B77B5B] shrink-0" />
                <span className="text-sm font-medium text-[#222522] group-hover:text-[#F4F0E7] transition-colors">
                  {n}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <h2 className="font-heading text-2xl font-bold text-[#222522] mb-6">
          Recommended Printing Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {relatedServices.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group bg-[#FFFFFF] border border-[#E4DED2] rounded-2xl overflow-hidden hover:border-[#B77B5B] transition-colors"
            >
              <div className="relative aspect-[16/10] bg-[#D8D0C1]">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-lg font-bold text-[#222522] group-hover:text-[#B77B5B]">
                  {s.name}
                </h3>
                <p className="text-xs text-[#77766F] mt-1.5">{s.shortDesc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
