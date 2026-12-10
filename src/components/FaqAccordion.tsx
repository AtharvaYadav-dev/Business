"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FAQ_ITEMS } from "@/data/shipchat";
import { ChevronDownIcon } from "./Icons";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-3.5">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <motion.div
            key={item.question}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            whileHover={{ y: -2 }}
            className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-violet-300 bg-white shadow-[0_18px_40px_-14px_rgba(139,92,246,0.22)]"
                : "border-slate-200/90 bg-white/85 hover:border-cyan-300 hover:shadow-[0_14px_30px_-14px_rgba(6,182,212,0.18)]"
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/60"
              >
                <span className="font-display text-base sm:text-lg font-bold text-[#0F1021]">
                  {item.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isOpen
                      ? "bg-gradient-to-br from-cyan-500 to-violet-600 text-white shadow-md"
                      : "border border-slate-200 bg-[#FAF8FF] text-slate-600"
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
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-5 pt-0.5 text-sm sm:text-base leading-relaxed text-slate-600 border-t border-slate-100">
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
