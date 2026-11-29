"use client";

import React from "react";
import { motion } from "framer-motion";
import { Headphones, Zap, Truck, Scissors, Layers, ShieldCheck } from "lucide-react";

const STRENGTHS = [
  {
    Icon: Headphones,
    title: "Real-time expert assistance",
    desc: "Direct guidance on paper stock, ink coverage, and file setup from our press floor.",
  },
  {
    Icon: Zap,
    title: "Client-focused and prompt",
    desc: "Clear communication from proof approval through finishing and dispatch.",
  },
  {
    Icon: Truck,
    title: "Speedy delivery",
    desc: "Reliable turnaround schedules for Greater Noida and NCR commercial orders.",
  },
];

const FINISHING = [
  { Icon: Scissors, title: "Precision Guillotine Trimming", desc: "Clean, square edges across bulk stacks." },
  { Icon: Layers, title: "Matte & Gloss Lamination", desc: "Protective film for brochures, boxes, and labels." },
  { Icon: ShieldCheck, title: "Creasing, Folding & Binding", desc: "Saddle-stitch, wiro-O, and mono-carton pasting." },
];

export function AnimatedQualityCards() {
  return (
    <div className="space-y-14">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STRENGTHS.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: idx * 0.12 }}
            whileHover={{ y: -6 }}
            className="group bg-[#FFFFFF] border border-[#E4DED2] p-6 sm:p-8 rounded-2xl hover:border-[#343B35] hover:shadow-xl transition-colors"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#343B35] text-[#F4F0E7] flex items-center justify-center mb-5 group-hover:bg-[#B77B5B] group-hover:rotate-6 transition-all duration-300">
              <item.Icon className="w-6 h-6" />
            </div>
            <h2 className="font-heading text-xl font-bold text-[#222522]">{item.title}</h2>
            <p className="text-sm text-[#77766F] mt-2 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-[#343B35] text-[#F4F0E7] p-6 sm:p-10 rounded-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B77B5B] mb-2">
          FINISHING CAPABILITIES
        </p>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#FFFFFF] mb-8">
          Post-Press &amp; Finishing Standards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FINISHING.map((f, idx) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group border border-[#F4F0E7]/15 bg-[#222522]/45 p-5 rounded-xl hover:border-[#B77B5B] transition-colors"
            >
              <f.Icon className="w-6 h-6 text-[#B77B5B] mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading text-base font-bold text-[#FFFFFF]">{f.title}</h3>
              <p className="text-xs text-[#F4F0E7]/75 mt-1.5 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
