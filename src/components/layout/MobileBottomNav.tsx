"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Printer, Package, Image as ImageIcon, Phone } from "lucide-react";

const ITEMS = [
  { label: "Home", href: "/", Icon: Home },
  { label: "Services", href: "/services", Icon: Printer },
  { label: "Products", href: "/products", Icon: Package },
  { label: "Portfolio", href: "/portfolio", Icon: ImageIcon },
  { label: "Contact", href: "/contact", Icon: Phone },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#E4DED2]"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-5 h-16 px-1">
        {ITEMS.map(({ label, href, Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors ${
                active ? "text-[#343B35]" : "text-[#77766F]"
              }`}
            >
              <span
                className={`px-3 py-1 rounded-full transition-colors ${
                  active ? "bg-[#343B35] text-[#F4F0E7]" : "bg-transparent"
                }`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
