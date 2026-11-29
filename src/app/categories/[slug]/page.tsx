import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { categories } from "@/data/catalog";
import { services } from "@/data/services";

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = categories.find((x) => x.slug === slug);
  if (!c) return { title: "Category Not Found" };
  return { title: c.name, description: c.description };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = categories.find((x) => x.slug === slug);
  if (!cat) notFound();

  const catServices = services.filter((s) => s.categorySlug === slug);
  const otherCats = categories.filter((c) => c.slug !== slug);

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
              <Link href="/categories" className="hover:text-[#FFFFFF]">Categories</Link> /{" "}
              <span className="text-[#FFFFFF] font-semibold">{cat.name}</span>
            </nav>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
              PRINTING CATEGORY
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] leading-tight">
              {cat.name}
            </h1>
            <p className="text-base text-[#F4F0E7]/80 max-w-xl leading-relaxed">
              {cat.description}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-[#F4F0E7]/15 shadow-2xl">
              <Image src={cat.image} alt={cat.name} fill priority className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services in this Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-heading text-2xl font-bold text-[#222522] mb-8">
          Services Under {cat.name}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {catServices.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group bg-[#FFFFFF] border border-[#E4DED2] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-5 hover:border-[#343B35] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative w-full sm:w-44 h-44 sm:h-auto rounded-xl overflow-hidden bg-[#F4F0E7] shrink-0">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-between flex-1 py-1 space-y-3">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#222522] group-hover:text-[#B77B5B] transition-colors">
                    {s.name}
                  </h3>
                  <p className="text-sm text-[#77766F] mt-1.5 leading-relaxed">
                    {s.description}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {s.benefits.slice(0, 2).map((b) => (
                      <li key={b} className="flex items-center gap-2 text-xs text-[#222522]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B77B5B] shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="text-xs font-bold text-[#343B35] inline-flex items-center gap-1 group-hover:text-[#B77B5B]">
                  View Specifications <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Explore Other Categories */}
      <section className="border-t border-[#E4DED2] bg-[#FFFFFF]/60 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-xl font-bold text-[#222522] mb-6">
            Explore Other Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {otherCats.map((c) => (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                className="bg-[#FFFFFF] border border-[#E4DED2] p-5 rounded-xl hover:border-[#B77B5B] transition-colors"
              >
                <h3 className="font-heading text-base font-bold text-[#222522]">{c.name}</h3>
                <p className="text-xs text-[#77766F] mt-1">{c.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
