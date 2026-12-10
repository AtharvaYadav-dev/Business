"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HERO_SHOWCASE_SCENARIOS } from "@/data/shipchat";
import { BoltIcon, CheckIcon } from "./Icons";

const ACCENT_MAP = {
  cyan: {
    pillActive: "border-cyan-400/50 bg-cyan-500/20 text-cyan-200",
    borderGlow: "from-cyan-500/45 via-violet-500/35 to-emerald-400/45",
    progressBar: "from-cyan-400 via-sky-400 to-emerald-400",
    updateCard: "border-cyan-400/30 bg-cyan-500/10",
    updateLabel: "text-cyan-300",
    badge: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  },
  violet: {
    pillActive: "border-violet-400/50 bg-violet-500/20 text-violet-200",
    borderGlow: "from-violet-500/45 via-fuchsia-500/35 to-cyan-400/45",
    progressBar: "from-violet-400 via-fuchsia-400 to-pink-400",
    updateCard: "border-violet-400/30 bg-violet-500/10",
    updateLabel: "text-violet-300",
    badge: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  },
  emerald: {
    pillActive: "border-emerald-400/50 bg-emerald-500/20 text-emerald-200",
    borderGlow: "from-emerald-400/45 via-cyan-500/35 to-amber-400/40",
    progressBar: "from-emerald-400 via-teal-400 to-amber-300",
    updateCard: "border-emerald-400/30 bg-emerald-500/10",
    updateLabel: "text-emerald-300",
    badge: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  },
};

export function HeroAsyncPreview() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SHOWCASE_SCENARIOS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused]);

  const scenario = HERO_SHOWCASE_SCENARIOS[activeIdx];
  const palette = ACCENT_MAP[scenario.accent];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative rounded-2xl p-[1px] bg-gradient-to-br ${palette.borderGlow} shadow-[0_0_50px_rgba(6,182,212,0.16)] transition-all duration-500`}
    >
      <div className="rounded-2xl bg-[#0D1021]/95 p-5 backdrop-blur-xl">
        {/* Header Bar with Scenario Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 mb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs text-slate-200">
              {scenario.channel}
            </span>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#070812] p-0.5">
            {HERO_SHOWCASE_SCENARIOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIdx(idx);
                  setPaused(true);
                }}
                className={`rounded-md px-2 py-1 font-mono text-[10px] transition-all ${
                  idx === activeIdx
                    ? palette.pillActive + " border"
                    : "border border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Chat-to-Shipped Flow */}
        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-3.5 text-xs sm:text-sm"
          >
            {/* 01 Founder Brief */}
            <div className="rounded-xl border border-slate-800/90 bg-[#070812]/90 p-3.5">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-400 mb-1.5">
                <span className="text-slate-200 font-medium">
                  01 • Founder Brief
                </span>
                <span>{scenario.briefTime}</span>
              </div>
              <p className="text-slate-300 leading-relaxed">
                &ldquo;{scenario.founderBrief}&rdquo;
              </p>
            </div>

            {/* 02 Async Build Progress Connector */}
            <div className="px-1">
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 mb-1.5">
                <span>02 • Async Engineering Sprint (No Zoom Calls)</span>
                <span className="text-emerald-400">100% Shipped</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                <motion.div
                  key={`bar-${scenario.id}`}
                  initial={{ width: "15%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.85, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${palette.progressBar}`}
                />
              </div>
            </div>

            {/* 03 Shipped Delivery */}
            <div className={`rounded-xl border p-3.5 ${palette.updateCard}`}>
              <div
                className={`flex items-center justify-between font-mono text-[11px] mb-1.5 ${palette.updateLabel}`}
              >
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <BoltIcon className="w-3.5 h-3.5" />
                  03 • ShipChat Delivery
                </span>
                <span>{scenario.shipTime}</span>
              </div>
              <p className="text-slate-100 leading-relaxed">
                {scenario.shipUpdate}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] ${palette.badge}`}
                >
                  <CheckIcon className="w-3 h-3" />
                  <span>{scenario.durationBadge}</span>
                </span>
                <span className="rounded-md border border-slate-700/70 bg-[#070812]/80 px-2 py-1 font-mono text-[10px] text-slate-300">
                  Loom + Live PR
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
