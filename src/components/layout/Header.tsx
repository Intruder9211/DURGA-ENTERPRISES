"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, ArrowRight } from "lucide-react";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { categories, products } from "@/data/catalog";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "products" | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus with Escape from anywhere (not only when the toggle has focus).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Close menus after navigation (e.g. browser back/forward).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#F4F0E7]/95 backdrop-blur-md border-b border-[#E4DED2] shadow-sm"
          : "bg-[#F4F0E7]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label={company.name}>
          <Image
            src="/assets/logo/logo-header.webp"
            alt={`${company.name} logo`}
            width={140}
            height={86}
            priority
            className="h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${
              isActive("/") ? "text-[#343B35] font-semibold" : "text-[#77766F] hover:text-[#222522]"
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`text-sm font-medium transition-colors ${
              isActive("/about") ? "text-[#343B35] font-semibold" : "text-[#77766F] hover:text-[#222522]"
            }`}
          >
            About
          </Link>

          {/* Services Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("services")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === "services"}
              onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}
              onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
              className={`flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                isActive("/services") ? "text-[#343B35] font-semibold" : "text-[#77766F] hover:text-[#222522]"
              }`}
            >
              <span>Services</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {openMenu === "services" && (
              <div className="absolute left-0 top-full w-[520px] bg-[#FFFFFF] border border-[#E4DED2] shadow-xl p-5 grid grid-cols-2 gap-3 z-50">
                <div className="col-span-2 flex items-center justify-between border-b border-[#E4DED2] pb-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B77B5B]">
                    Our Services
                  </span>
                  <Link
                    href="/services"
                    onClick={() => setOpenMenu(null)}
                    className="text-xs font-semibold text-[#343B35] hover:text-[#B77B5B] flex items-center gap-1"
                  >
                    All Services <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    onClick={() => setOpenMenu(null)}
                    className="p-2 rounded-sm hover:bg-[#F4F0E7] transition-colors"
                  >
                    <p className="text-sm font-semibold text-[#222522]">{s.name}</p>
                    <p className="text-xs text-[#77766F] line-clamp-1 mt-0.5">{s.shortDesc}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Products Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("products")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              aria-expanded={openMenu === "products"}
              onClick={() => setOpenMenu(openMenu === "products" ? null : "products")}
              onKeyDown={(e) => e.key === "Escape" && setOpenMenu(null)}
              className={`flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                isActive("/products") ? "text-[#343B35] font-semibold" : "text-[#77766F] hover:text-[#222522]"
              }`}
            >
              <span>Products</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {openMenu === "products" && (
              <div className="absolute left-0 top-full w-[480px] bg-[#FFFFFF] border border-[#E4DED2] shadow-xl p-5 grid grid-cols-2 gap-4 z-50">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B77B5B] mb-2">
                    Categories
                  </p>
                  <div className="space-y-1.5">
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/categories/${c.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="block text-sm text-[#222522] hover:text-[#B77B5B] py-1"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B77B5B] mb-2">
                    Featured Products
                  </p>
                  <div className="space-y-1.5">
                    {products.slice(0, 4).map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="block text-sm text-[#222522] hover:text-[#B77B5B] py-1"
                      >
                        {p.name}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href="/products"
                    onClick={() => setOpenMenu(null)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#343B35] mt-3 hover:text-[#B77B5B]"
                  >
                    View All Products <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/portfolio"
            className={`text-sm font-medium transition-colors ${
              isActive("/portfolio") ? "text-[#343B35] font-semibold" : "text-[#77766F] hover:text-[#222522]"
            }`}
          >
            Portfolio
          </Link>
          <Link
            href="/industries"
            className={`text-sm font-medium transition-colors ${
              isActive("/industries") ? "text-[#343B35] font-semibold" : "text-[#77766F] hover:text-[#222522]"
            }`}
          >
            Industries
          </Link>
          <Link
            href="/contact"
            className={`text-sm font-medium transition-colors ${
              isActive("/contact") ? "text-[#343B35] font-semibold" : "text-[#77766F] hover:text-[#222522]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href={company.contact.phoneHref}
            className="flex items-center gap-1.5 text-sm font-medium text-[#222522] hover:text-[#B77B5B]"
          >
            <Phone className="w-4 h-4 text-[#B77B5B]" />
            <span>{company.contact.phone}</span>
          </a>
          <Link
            href="/contact"
            className="bg-[#343B35] text-[#F4F0E7] px-5 py-2.5 text-sm font-semibold rounded-sm hover:bg-[#B77B5B] transition-colors"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="lg:hidden p-2 text-[#222522] border border-[#E4DED2] rounded-sm"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Slide-down Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#E4DED2] px-4 py-4 space-y-2">
          {[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Services", href: "/services" },
            { label: "Products", href: "/products" },
            { label: "Categories", href: "/categories" },
            { label: "Portfolio", href: "/portfolio" },
            { label: "Industries", href: "/industries" },
            { label: "Printing Process", href: "/process" },
            { label: "Quality & Finishing", href: "/quality" },
            { label: "FAQs", href: "/faq" },
            { label: "Contact Us", href: "/contact" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 px-3 text-sm font-medium rounded-sm ${
                isActive(item.href)
                  ? "bg-[#343B35] text-[#F4F0E7]"
                  : "text-[#222522] hover:bg-[#F4F0E7]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
