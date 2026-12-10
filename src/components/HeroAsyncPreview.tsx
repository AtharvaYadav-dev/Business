"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HERO_SHOWCASE_SCENARIOS } from "@/data/shipchat";
import { BoltIcon, CheckIcon } from "./Icons";

const ACCENT_MAP = {
  cyan: {
    pillActive:
      "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_6px_18px_-4px_rgba(6,182,212,0.5)]",
    borderFrame: "from-cyan-400 via-violet-500 to-pink-500",
    shadowGlow: "shadow-[0_28px_70px_-14px_rgba(6,182,212,0.32)]",
    progressBar: "from-cyan-400 via-sky-500 to-blue-600",
    updateCard: "border-cyan-200 bg-gradient-to-br from-cyan-50/90 to-sky-50/70",
    updateLabel: "text-cyan-700",
    badge: "border-emerald-300 bg-emerald-50 text-emerald-700",
  },
  violet: {
    pillActive:
      "bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-[0_6px_18px_-4px_rgba(139,92,246,0.5)]",
    borderFrame: "from-violet-500 via-pink-500 to-amber-400",
    shadowGlow: "shadow-[0_28px_70px_-14px_rgba(139,92,246,0.32)]",
    progressBar: "from-violet-500 via-fuchsia-500 to-pink-500",
    updateCard:
      "border-violet-200 bg-gradient-to-br from-violet-50/90 to-pink-50/70",
    updateLabel: "text-violet-700",
    badge: "border-emerald-300 bg-emerald-50 text-emerald-700",
  },
  amber: {
    pillActive:
      "bg-gradient-to-r from-amber-500 to-pink-500 text-white shadow-[0_6px_18px_-4px_rgba(245,158,11,0.5)]",
    borderFrame: "from-amber-400 via-pink-500 to-cyan-400",
    shadowGlow: "shadow-[0_28px_70px_-14px_rgba(245,158,11,0.3)]",
    progressBar: "from-amber-400 via-orange-500 to-pink-500",
    updateCard:
      "border-amber-200 bg-gradient-to-br from-amber-50/90 to-orange-50/70",
    updateLabel: "text-amber-800",
    badge: "border-emerald-300 bg-emerald-50 text-emerald-700",
  },
};

export function HeroAsyncPreview() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SHOWCASE_SCENARIOS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const scenario = HERO_SHOWCASE_SCENARIOS[activeIdx];
  const palette = ACCENT_MAP[scenario.accent];

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative rounded-3xl p-[2px] bg-gradient-to-br ${palette.borderFrame} ${palette.shadowGlow} transition-shadow duration-500`}
    >
      <div className="rounded-[22px] bg-white/95 p-5 sm:p-6 backdrop-blur-xl">
        {/* Header Bar with Scenario Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-200/80">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-xs font-semibold text-slate-800">
              {scenario.channel}
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1">
            {HERO_SHOWCASE_SCENARIOS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setActiveIdx(idx);
                  setPaused(true);
                }}
                className={`rounded-lg px-2.5 py-1 font-mono text-[10px] font-semibold transition-all ${
                  idx === activeIdx
                    ? palette.pillActive
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Animated Chat-to-Shipped Flow */}
        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-3.5 text-xs sm:text-sm"
          >
            {/* 01 Founder Brief */}
            <div className="rounded-2xl border border-slate-200/90 bg-[#FAF8FF] p-3.5">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-500 mb-1.5">
                <span className="text-slate-800 font-semibold">
                  01 • Founder Brief
                </span>
                <span>{scenario.briefTime}</span>
              </div>
              <p className="text-slate-700 leading-relaxed">
                &ldquo;{scenario.founderBrief}&rdquo;
              </p>
            </div>

            {/* 02 Async Build Progress Connector */}
            <div className="px-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-500 mb-1.5">
                <span className="font-medium">
                  02 • Async Build Sprint (Zero Zoom Calls)
                </span>
                <span className="font-semibold text-emerald-600">
                  100% Shipped
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                <motion.div
                  key={`bar-${scenario.id}`}
                  initial={{ width: "12%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${palette.progressBar}`}
                />
              </div>
            </div>

            {/* 03 Shipped Delivery */}
            <div className={`rounded-2xl border p-4 ${palette.updateCard}`}>
              <div
                className={`flex items-center justify-between font-mono text-[11px] mb-1.5 ${palette.updateLabel}`}
              >
                <span className="inline-flex items-center gap-1.5 font-bold">
                  <BoltIcon className="w-3.5 h-3.5" />
                  03 • ShipChat Delivery
                </span>
                <span className="font-medium">{scenario.shipTime}</span>
              </div>
              <p className="text-slate-800 leading-relaxed font-medium">
                {scenario.shipUpdate}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold ${palette.badge}`}
                >
                  <CheckIcon className="w-3 h-3" />
                  <span>{scenario.durationBadge}</span>
                </span>
                <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-700">
                  Loom + Live PR
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
