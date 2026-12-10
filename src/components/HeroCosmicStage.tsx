"use client";

import React from "react";
import { motion } from "framer-motion";
import { BoltIcon, CheckIcon } from "./Icons";

export function HeroCosmicStage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.16 }}
      className="relative w-full max-w-full overflow-hidden rounded-[26px] sm:rounded-[30px] border border-white/15 bg-gradient-to-br from-[#171234] via-[#100C24] to-[#090818] p-4 sm:p-6 shadow-[0_28px_80px_-18px_rgba(139,92,246,0.35)]"
    >
      {/* Subtle Inner Specular Rim & Soft Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[26px] sm:rounded-[30px] ring-1 ring-inset ring-white/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-violet-500/20 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-cyan-400/15 blur-[90px]"
      />

      {/* Focused High-Contrast #launch-sprint Card */}
      <div
        id="launch-sprint"
        className="relative z-10 rounded-2xl bg-[#0B0D1E] border border-white/15 p-4 sm:p-5 shadow-2xl space-y-4"
      >
        {/* Clean Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950">
              <BoltIcon className="w-3.5 h-3.5" />
            </span>
            <span className="font-mono text-xs font-semibold text-white truncate">
              #launch-sprint
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              2 slots open
            </span>
            <span className="inline-flex items-center rounded-full border border-cyan-400/45 bg-cyan-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-200">
              0 Calls
            </span>
          </div>
        </div>

        {/* Step 1: Founder Brief */}
        <div className="rounded-xl border border-white/12 bg-[#121631] px-4 py-3">
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-amber-200 mb-1">
            <span>Founder Brief • WhatsApp</span>
            <span className="text-slate-300">Mon 10:15 AM</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
            &ldquo;Need a Next.js landing page + currency toggle + WhatsApp
            lead intake before Thursday.&rdquo;
          </p>
        </div>

        {/* Clean Flow Connector */}
        <div className="flex items-center gap-2.5 px-1 font-mono text-[11px] text-slate-300">
          <span className="h-px flex-1 bg-white/10" />
          <span className="text-cyan-300">↓ Built async • Zero meetings</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        {/* Step 2: Shipped Delivery + Pre-recorded Loom */}
        <div className="rounded-xl border border-emerald-400/40 bg-[#0D1F22] px-4 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] mb-1.5">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <CheckIcon className="w-3.5 h-3.5 text-emerald-300" />
              Shipped in 32h
            </span>
            <span className="text-emerald-200">Pre-recorded Loom</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
            Live staging URL, Git repo &amp;{" "}
            <span className="text-white font-semibold">
              pre-recorded async Loom walkthrough
            </span>{" "}
            delivered for review.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
