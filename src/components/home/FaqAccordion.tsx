"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.question}
            onMouseEnter={() => setOpenIdx(idx)}
            className={`rounded-2xl border transition-colors duration-200 ${
              isOpen
                ? "bg-[#343B35] border-[#343B35] text-[#F4F0E7] shadow-lg"
                : "bg-[#FFFFFF] border-[#E4DED2] text-[#222522] hover:border-[#B77B5B]"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-heading text-base sm:text-lg font-bold cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#B77B5B]">{String(idx + 1).padStart(2, "0")}</span>
                <span>{item.question}</span>
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-[#B77B5B]" : "text-[#77766F]"
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-5 sm:px-6 pb-5 sm:pb-6 pl-12 sm:pl-14 text-sm text-[#F4F0E7]/85 leading-relaxed">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
