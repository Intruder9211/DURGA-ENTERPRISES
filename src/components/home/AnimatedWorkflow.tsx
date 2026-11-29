"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, FileCheck2, Printer, PackageCheck } from "lucide-react";
import type { ProcessStage } from "@/types";

const ICONS = [MessageSquare, FileCheck2, Printer, PackageCheck];

export function AnimatedWorkflow({ stages }: { stages: ProcessStage[] }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % stages.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [stages.length]);

  const current = stages[activeStep];
  const progressPct = ((activeStep + 1) / stages.length) * 100;

  return (
    <div className="space-y-8">
      {/* Horizontal / Vertical Live Pipeline Track */}
      <div className="relative pt-4 pb-2">
        {/* Background track */}
        <div className="hidden sm:block absolute top-11 left-8 right-8 h-[3px] bg-[#E4DED2]" aria-hidden="true" />
        {/* Animated active progress track */}
        <motion.div
          className="hidden sm:block absolute top-11 left-8 h-[3px] bg-[#B77B5B]"
          animate={{ width: `calc(${((activeStep) / (stages.length - 1)) * 100}% - 4rem)` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 relative z-10">
          {stages.map((st, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const isActive = idx === activeStep;
            const isDone = idx < activeStep;

            return (
              <button
                key={st.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className="flex flex-col items-center text-center group cursor-pointer focus:outline-none"
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.12 : 1,
                    backgroundColor: isActive ? "#343B35" : isDone ? "#B77B5B" : "#FFFFFF",
                    color: isActive || isDone ? "#F4F0E7" : "#222522",
                  }}
                  transition={{ duration: 0.3 }}
                  className="w-14 h-14 rounded-full border-2 border-[#343B35]/20 flex items-center justify-center shadow-sm relative"
                >
                  <Icon className="w-6 h-6" />
                  {isActive && (
                    <motion.span
                      layoutId="workflow-pulse"
                      className="absolute -inset-1.5 rounded-full border-2 border-[#B77B5B]/60"
                      animate={{ scale: [1, 1.15, 1], opacity: [0.8, 0.2, 0.8] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                      aria-hidden="true"
                    />
                  )}
                </motion.div>

                <span className="mt-3 font-mono text-[11px] font-bold text-[#B77B5B]">
                  0{st.step}
                </span>
                <span
                  className={`font-heading text-sm sm:text-base font-bold mt-0.5 transition-colors ${
                    isActive ? "text-[#343B35]" : "text-[#77766F]"
                  }`}
                >
                  {st.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Stage Detail Bar */}
      <div className="bg-[#FFFFFF] border border-[#E4DED2] rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-1"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#B77B5B]">
              Active Stage 0{current.step} of 0{stages.length}
            </p>
            <h3 className="font-heading text-xl font-bold text-[#222522]">
              {current.title}
            </h3>
            <p className="text-sm text-[#77766F]">{current.description}</p>
          </motion.div>
        </AnimatePresence>

        <div className="shrink-0 text-right">
          <span className="font-mono text-xs text-[#77766F] block mb-1">
            {Math.round(progressPct)}% Complete
          </span>
          <div className="w-32 h-1.5 bg-[#E4DED2] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#343B35]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
