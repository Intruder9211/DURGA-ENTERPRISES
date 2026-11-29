import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { company } from "@/data/company";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return { title: "Service Not Found" };
  return { title: s.name, description: s.shortDesc };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((x) => x.slug === slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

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
              <Link href="/services" className="hover:text-[#FFFFFF]">Services</Link> /{" "}
              <span className="text-[#FFFFFF] font-semibold">{service.name}</span>
            </nav>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
              {service.categoryName}
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#FFFFFF] leading-tight">
              {service.name}
            </h1>
            <p className="text-base text-[#F4F0E7]/80 max-w-xl leading-relaxed">
              {service.description}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="bg-[#B77B5B] text-[#FFFFFF] px-6 py-3 text-sm font-semibold rounded-sm hover:bg-[#a1694b] transition-colors"
              >
                Request Quote →
              </Link>
              <a
                href={company.contact.phoneHref}
                className="border border-[#F4F0E7]/35 text-[#F4F0E7] px-6 py-3 text-sm font-semibold rounded-sm hover:border-[#FFFFFF]"
              >
                Call {company.contact.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#F4F0E7]/15 shadow-2xl">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Applications & Benefits — Editorial Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#E4DED2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-[#343B35] text-[#F4F0E7] p-8 sm:p-10 rounded-2xl flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
                WHERE IT&apos;S USED
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFFFFF] mt-2 mb-6">
                Common Applications
              </h2>
              <ul className="space-y-4">
                {service.applications.map((a, idx) => (
                  <li
                    key={a}
                    className="group flex items-center gap-4 border-b border-[#F4F0E7]/12 pb-3 last:border-b-0 last:pb-0 hover:translate-x-1.5 hover:border-[#B77B5B]/60 transition-all duration-200 cursor-default"
                  >
                    <span className="font-mono text-xs font-bold text-[#B77B5B] group-hover:scale-110 transition-transform">
                      0{idx + 1}
                    </span>
                    <span className="text-sm sm:text-base text-[#F4F0E7]/90 group-hover:text-[#FFFFFF] transition-colors">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E4DED2] p-8 sm:p-10 rounded-2xl flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
                WHY IT WORKS
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#222522] mt-2 mb-6">
                Key Production Benefits
              </h2>
              <ul className="space-y-4">
                {service.benefits.map((b) => (
                  <li
                    key={b}
                    className="group flex items-start gap-3 bg-[#F4F0E7]/70 p-3.5 rounded-xl border border-[#E4DED2] hover:bg-[#343B35] hover:border-[#343B35] hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-default"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#343B35] group-hover:text-[#B77B5B] shrink-0 mt-0.5 transition-colors" />
                    <span className="text-sm font-medium text-[#222522] group-hover:text-[#F4F0E7] transition-colors">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-heading text-2xl font-bold text-[#222522] mb-6">
          Other Printing Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={`/services/${r.slug}`}
              className="group bg-[#FFFFFF] border border-[#E4DED2] p-5 rounded-xl hover:border-[#B77B5B] transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B77B5B]">
                  {r.categoryName}
                </p>
                <h3 className="font-heading text-lg font-bold text-[#222522] mt-1 group-hover:text-[#B77B5B]">
                  {r.name}
                </h3>
                <p className="text-xs text-[#77766F] mt-1.5">{r.shortDesc}</p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[#343B35] inline-flex items-center gap-1">
                Explore <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
