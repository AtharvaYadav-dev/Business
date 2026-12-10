"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Currency, getFaqItems } from "@/data/shipchat";
import { ChevronDownIcon } from "./Icons";

export function FaqAccordion({ currency }: { currency: Currency }) {
  // Default key buyer objection FAQs open (requirements, >48h milestones, payments)
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1, 2]);
  const items = getFaqItems(currency);

  const handleToggle = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <motion.div
            key={item.question}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className={`rounded-2xl border backdrop-blur-xl transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-violet-300/45 bg-[#120F2B]/95 shadow-[0_20px_48px_-14px_rgba(139,92,246,0.3)]"
                : "border-white/12 bg-[#0F0C24]/80 hover:border-white/25"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                data-cursor="magnetic"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(idx)}
                className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
              >
                <span className="font-display text-base sm:text-lg font-semibold text-white">
                  {item.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-amber-200/40 bg-gradient-to-br from-violet-500 to-cyan-500 text-white"
                      : "border-white/15 bg-white/5 text-slate-300"
                  }`}
                >
                  <ChevronDownIcon className="w-4 h-4" />
                </motion.span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 pt-0.5 text-sm sm:text-base leading-relaxed text-slate-200 border-t border-white/10">
                    <div className="pt-3.5">{item.answer}</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
