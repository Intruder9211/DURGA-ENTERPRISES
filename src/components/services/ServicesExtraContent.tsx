"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FileCheck2, Layers, Clock, ArrowRight } from "lucide-react";
import { AnimatedWorkflow } from "@/components/home/AnimatedWorkflow";
import { processStages } from "@/data/catalog";

const HIGHLIGHTS = [
  {
    Icon: Layers,
    title: "Offset & Digital Under One Roof",
    desc: "Short urgent runs go on our digital press; bulk commercial orders run economically on sheet-fed offset.",
  },
  {
    Icon: FileCheck2,
    title: "Pre-Press Artwork Check",
    desc: "Every file is checked for CMYK colour mode, 3mm bleed, and trim margins before plates are burned.",
  },
  {
    Icon: Clock,
    title: "Prompt Turnaround & Dispatch",
    desc: "Clear delivery timelines from proof approval to finishing, cutting, and final packing.",
  },
];

export function ServicesExtraContent() {
  return (
    <div className="space-y-16">
      {/* Animated Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.12 }}
              className="bg-[#FFFFFF] border border-[#E4DED2] p-6 rounded-xl space-y-3 hover:border-[#B77B5B] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-[#F4F0E7] flex items-center justify-center text-[#343B35]">
                <item.Icon className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-lg font-bold text-[#222522]">
                {item.title}
              </h3>
              <p className="text-sm text-[#77766F] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Live Animated Workflow */}
      <section className="bg-[#FFFFFF]/60 border-y border-[#E4DED2] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B]">
              HOW WE WORK
            </p>
            <h2 className="font-heading text-3xl font-bold text-[#222522] mt-1">
              From Artwork to Finished Delivery
            </h2>
          </div>
          <AnimatedWorkflow stages={processStages} />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-r from-[#343B35] to-[#222522] text-[#F4F0E7] p-8 sm:p-10 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
        >
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
              Not sure which paper stock or print method fits?
            </h2>
            <p className="text-sm text-[#F4F0E7]/80 mt-1">
              Share your quantity and size—we&apos;ll recommend the most cost-effective option.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#B77B5B] text-[#FFFFFF] px-6 py-3 text-sm font-semibold rounded-sm hover:bg-[#a1694b] transition-colors shrink-0"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
