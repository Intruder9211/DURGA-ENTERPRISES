"use client";

import React from "react";
import { motion } from "framer-motion";
import { company } from "@/data/company";

export function FloatingWhatsApp() {
  const url = `https://wa.me/${company.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${company.name}, I would like to enquire about a printing job.`
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 md:bottom-6 right-5 z-50 w-13 h-13 rounded-full bg-[#25D366] text-[#FFFFFF] flex items-center justify-center shadow-xl hover:bg-[#1ebe5d] hover:scale-105 transition-all duration-200"
    >
      <motion.span
        className="absolute inset-0 rounded-full bg-[#25D366]/50 -z-10"
        animate={{ scale: [1, 1.45, 1], opacity: [0.7, 0, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 32 32"
        fill="currentColor"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.67 8.637 2.67 16c0 2.347.613 4.64 1.773 6.667L2.56 29.333l6.827-1.787A13.27 13.27 0 0016.004 29.333c7.36 0 13.333-5.973 13.333-13.333S23.364 2.667 16.004 2.667zm7.76 18.88c-.32.907-1.88 1.733-2.6 1.84-.667.107-1.507.147-2.427-.147-.56-.187-1.28-.427-2.2-.827-3.867-1.667-6.387-5.573-6.587-5.84-.187-.267-1.573-2.093-1.573-3.987s1-2.827 1.347-3.213c.347-.387.76-.48 1.013-.48.253 0 .507.013.733.013.24 0 .56-.093.867.653.32.773 1.093 2.667 1.187 2.867.093.2.16.427.027.693-.133.267-.2.427-.387.653-.2.227-.413.507-.587.68-.2.2-.4.413-.173.813.227.4 1.013 1.667 2.173 2.707 1.493 1.333 2.76 1.747 3.16 1.947.4.2.627.16.853-.093.227-.267.987-1.147 1.253-1.547.267-.4.533-.333.893-.2.36.133 2.293 1.08 2.693 1.28.4.2.653.293.747.453.093.16.093.933-.227 1.84z" />
      </svg>
    </a>
  );
}
