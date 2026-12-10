"use client";

import React, { useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  COMPARISON_ROWS,
  CONTACT_EMAIL,
  Currency,
  PlanId,
  PRICING_PLANS,
  SHIPPED_MARQUEE_ITEMS,
  TaskCategoryId,
  WHATSAPP_BASE_URL,
} from "@/data/shipchat";
import { AsyncStartModal } from "./AsyncStartModal";
import { CurrencyToggle } from "./CurrencyToggle";
import { DeliverableTabs } from "./DeliverableTabs";
import { FaqAccordion } from "./FaqAccordion";
import { HeroAsyncPreview } from "./HeroAsyncPreview";
import {
  ArrowRightIcon,
  ChatBubbleIcon,
  CheckIcon,
  ShipChatLogo,
  SparklesIcon,
  XIcon,
} from "./Icons";

const TRUST_BADGES = [
  {
    label: "100% Async (No Calls)",
    color: "from-cyan-500/20 to-sky-500/10 border-cyan-400/30 text-cyan-300",
    dot: "bg-cyan-400/20 text-cyan-300",
  },
  {
    label: "48-Hr Turnaround",
    color:
      "from-violet-500/20 to-fuchsia-500/10 border-violet-400/30 text-violet-300",
    dot: "bg-violet-400/20 text-violet-300",
  },
  {
    label: "Fixed Upfront Pricing",
    color:
      "from-emerald-500/20 to-teal-500/10 border-emerald-400/30 text-emerald-300",
    dot: "bg-emerald-400/20 text-emerald-300",
  },
  {
    label: "Pause or Cancel Anytime",
    color: "from-pink-500/20 to-rose-500/10 border-pink-400/30 text-pink-300",
    dot: "bg-pink-400/20 text-pink-300",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "Step 01",
    num: "01",
    title: "Pick a Sprint or Monthly Pass",
    description:
      "Choose fixed-scope delivery with transparent INR/USD pricing. No proposals or negotiation back-and-forth.",
    badgeClass:
      "from-cyan-400 to-blue-500 text-slate-950 shadow-[0_0_24px_rgba(6,182,212,0.35)]",
    borderHover: "hover:border-cyan-400/50",
    glowClass: "from-cyan-500/15 via-blue-500/5 to-transparent",
  },
  {
    step: "Step 02",
    num: "02",
    title: "Drop Your Brief in Chat",
    description:
      "Share a voice note, Loom video, Figma link, or rough bullet points on WhatsApp, Slack, or your dedicated board.",
    badgeClass:
      "from-violet-400 to-fuchsia-500 text-white shadow-[0_0_24px_rgba(139,92,246,0.35)]",
    borderHover: "hover:border-violet-400/50",
    glowClass: "from-violet-500/15 via-fuchsia-500/5 to-transparent",
  },
  {
    step: "Step 03",
    num: "03",
    title: "Review Shipped Work in 48 Hours",
    description:
      "Get a live staging link or pull request within 48 hours. Request unlimited async revisions until it is right.",
    badgeClass:
      "from-emerald-400 to-teal-400 text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.35)]",
    borderHover: "hover:border-emerald-400/50",
    glowClass: "from-emerald-500/15 via-teal-500/5 to-transparent",
  },
];

const MARQUEE_TONE_CLASS: Record<
  "cyan" | "violet" | "emerald" | "magenta" | "amber",
  string
> = {
  cyan: "border-cyan-400/35 bg-cyan-500/10 text-cyan-200",
  violet: "border-violet-400/35 bg-violet-500/10 text-violet-200",
  emerald: "border-emerald-400/35 bg-emerald-500/10 text-emerald-200",
  magenta: "border-pink-400/35 bg-pink-500/10 text-pink-200",
  amber: "border-amber-400/35 bg-amber-500/10 text-amber-200",
};

const MARQUEE_DOT_CLASS: Record<
  "cyan" | "violet" | "emerald" | "magenta" | "amber",
  string
> = {
  cyan: "bg-cyan-400",
  violet: "bg-violet-400",
  emerald: "bg-emerald-400",
  magenta: "bg-pink-400",
  amber: "bg-amber-400",
};

export function LandingPage() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPlan, setModalPlan] = useState<PlanId>("sprint");
  const [modalTaskType, setModalTaskType] = useState<TaskCategoryId>("web");
  const [modalBrief, setModalBrief] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const openModal = (options?: {
    plan?: PlanId;
    taskType?: TaskCategoryId;
    brief?: string;
  }) => {
    setModalPlan(options?.plan ?? "sprint");
    setModalTaskType(options?.taskType ?? "web");
    setModalBrief(options?.brief ?? "");
    setModalOpen(true);
  };

  const sprintPrice = PRICING_PLANS[0].price[currency];
  const retainerPrice = PRICING_PLANS[1].price[currency];

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070812] text-slate-50 overflow-x-clip">
        {/* Scroll-linked top gradient progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 shadow-[0_0_12px_rgba(139,92,246,0.75)]"
        />

        {/* Subtle structural grid + drifting aurora ambient orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-grid-aurora opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-36 -left-32 h-[440px] w-[440px] rounded-full bg-cyan-500/20 blur-[120px] animate-float-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-24 -right-40 h-[480px] w-[480px] rounded-full bg-violet-600/20 blur-[130px] animate-float-reverse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-10 left-1/3 h-[380px] w-[380px] rounded-full bg-pink-500/10 blur-[130px] animate-float-slow"
        />

        {/* 1. Sticky Glassmorphic Navbar */}
        <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#070812]/75 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 font-display font-bold tracking-tight text-white"
            >
              <ShipChatLogo className="w-7 h-7" />
              <span className="text-lg">ShipChat</span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm text-slate-300"
            >
              <a
                href="#how-it-works"
                className="hover:text-cyan-300 transition-colors"
              >
                How it works
              </a>
              <a
                href="#what-we-ship"
                className="hover:text-violet-300 transition-colors"
              >
                What we ship
              </a>
              <a
                href="#pricing"
                className="hover:text-emerald-300 transition-colors"
              >
                Pricing
              </a>
              <a
                href="#faq"
                className="hover:text-pink-300 transition-colors"
              >
                FAQ
              </a>
            </nav>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openModal()}
              className="relative overflow-hidden inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 shadow-[0_0_22px_rgba(6,182,212,0.3)] hover:brightness-110 transition-all"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-10 bg-white/40 blur-[2px] animate-shimmer"
              />
              <span className="relative">Start via Chat</span>
              <span aria-hidden="true" className="relative">
                →
              </span>
            </motion.button>
          </div>
        </header>

        <main className="relative z-10">
          {/* 2. Vibrant Hero Section */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-12 pb-14 sm:pt-18 sm:pb-20">
            <div className="flex flex-col items-start">
              {/* Status Pill + Currency Toggle Row */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-wrap items-center justify-between gap-3 w-full mb-7"
              >
                <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.18)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"
                  />
                  <span>2 async slots open for this week</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="hidden sm:inline font-mono text-xs text-slate-400">
                    Pricing region:
                  </span>
                  <CurrencyToggle
                    currency={currency}
                    onChange={setCurrency}
                    size="sm"
                    layoutId="hero-currency-pill"
                  />
                </div>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
                {/* Left Hero Copy (Staggered Entrance) */}
                <div className="lg:col-span-7">
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-cyan-300 mb-3 tracking-wide"
                  >
                    <SparklesIcon className="w-4 h-4 text-pink-400" />
                    <span>
                      Skip the Zoom calls. Drop a chat, get shipped work in 48
                      hours.
                    </span>
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.16 }}
                    className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.06] text-white"
                  >
                    Your async tech &amp; web partner.{" "}
                    <span className="bg-gradient-to-r from-cyan-300 via-violet-300 to-pink-400 bg-clip-text text-transparent">
                      Zero meetings.
                    </span>{" "}
                    <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                      48-hour delivery.
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.24 }}
                    className="mt-5 text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl"
                  >
                    Stop explaining your project on 45-minute Zoom calls. Send
                    your requirements on WhatsApp, Slack, or Trello—we build and
                    ship production-ready landing pages, UI fixes, and
                    automations while you sleep.
                  </motion.p>

                  {/* Primary + Secondary CTAs */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.32 }}
                    className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openModal({ plan: "sprint" })}
                      className="relative overflow-hidden inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 shadow-[0_0_32px_rgba(6,182,212,0.35)] hover:brightness-110 transition-all"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 w-12 bg-white/45 blur-[2px] animate-shimmer"
                      />
                      <ChatBubbleIcon className="relative w-4 h-4" />
                      <span className="relative">Start a Sprint in Chat</span>
                    </motion.button>

                    <motion.a
                      href="#what-we-ship"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-400/35 bg-[#0D1021]/90 px-6 py-3.5 text-sm sm:text-base font-medium text-slate-100 hover:border-violet-400/70 hover:bg-violet-500/10 transition-colors"
                    >
                      <span>See What We Ship</span>
                      <ArrowRightIcon className="w-4 h-4 text-violet-300" />
                    </motion.a>
                  </motion.div>

                  {/* Live Animated Currency Price Teaser */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400"
                  >
                    <span>Sprints from</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`hero-sprint-${currency}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="text-cyan-300 font-semibold tabular-nums"
                      >
                        {sprintPrice}
                      </motion.span>
                    </AnimatePresence>
                    <span>one-time • Monthly pass</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`hero-retainer-${currency}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="text-emerald-300 font-semibold tabular-nums"
                      >
                        {retainerPrice}/mo
                      </motion.span>
                    </AnimatePresence>
                  </motion.div>
                </div>

                {/* Right Interactive Async Preview Showcase */}
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.25 }}
                  className="lg:col-span-5"
                >
                  <HeroAsyncPreview />
                </motion.div>
              </div>

              {/* Colorful Trust Strip (4 Badges) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="mt-10 w-full grid grid-cols-2 lg:grid-cols-4 gap-3 pt-8 border-t border-slate-800/70"
              >
                {TRUST_BADGES.map((badge) => (
                  <div
                    key={badge.label}
                    className={`flex items-center gap-2.5 rounded-xl border bg-gradient-to-br px-3.5 py-2.5 text-xs sm:text-sm backdrop-blur-sm ${badge.color}`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${badge.dot}`}
                    >
                      <CheckIcon className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-medium text-slate-100">
                      {badge.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* 3. Live Animated "Shipped in 48h" Ticker / Marquee Bar */}
          <section
            aria-label="Recent 48-hour async deliverables"
            className="border-y border-slate-800/80 bg-[#0D1021]/70 py-3.5 backdrop-blur-md"
          >
            <div className="marquee-mask pause-on-hover overflow-hidden">
              <div className="flex w-max items-center gap-3.5 animate-marquee">
                {[...SHIPPED_MARQUEE_ITEMS, ...SHIPPED_MARQUEE_ITEMS].map(
                  (item, index) => (
                    <div
                      key={`${item.label}-${index}`}
                      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 font-mono text-xs whitespace-nowrap ${
                        MARQUEE_TONE_CLASS[item.tone]
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          MARQUEE_DOT_CLASS[item.tone]
                        }`}
                      />
                      <span className="font-medium">{item.label}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-white">{item.status}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </section>

          {/* 4. Comparison Table ("Old Agency Way vs. ShipChat") */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-22">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mb-10"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-2">
                Why Async Wins
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Old Agency Way vs.{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  ShipChat
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300/90">
                Traditional freelancers and agencies optimize for billable hours
                and status meetings. We optimize for shipped commits.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Old Agency Way Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45 }}
                className="rounded-2xl border border-rose-500/25 bg-gradient-to-b from-rose-500/5 to-[#0D1021]/90 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-rose-500/15">
                  <h3 className="font-display text-lg font-semibold text-slate-200">
                    Traditional Freelancers &amp; Agencies
                  </h3>
                  <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[11px] text-rose-300">
                    Slow &amp; Call-Heavy
                  </span>
                </div>
                <ul className="space-y-4">
                  {COMPARISON_ROWS.map((row) => (
                    <li key={row.dimension} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-400">
                        <XIcon className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          {row.dimension}
                        </p>
                        <p className="text-sm text-slate-400 mt-0.5">
                          {row.oldWay}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* ShipChat Studio Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="relative rounded-2xl p-[1px] bg-gradient-to-br from-cyan-400/55 via-emerald-400/45 to-violet-500/50 shadow-[0_0_45px_rgba(16,185,129,0.14)]"
              >
                <div className="h-full rounded-2xl bg-[#0D1021]/95 p-6 sm:p-7">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/80">
                    <h3 className="font-display text-lg font-semibold text-white">
                      ShipChat Studio
                    </h3>
                    <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                      48-Hr Cadence
                    </span>
                  </div>
                  <ul className="space-y-4">
                    {COMPARISON_ROWS.map((row) => (
                      <li key={row.dimension} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                          <CheckIcon className="w-3.5 h-3.5" />
                        </span>
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300/90">
                            {row.dimension}
                          </p>
                          <p className="text-sm text-slate-100 mt-0.5">
                            {row.shipChat}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </section>

          {/* 5. How It Works (3-Step Horizontal Cards) */}
          <section
            id="how-it-works"
            className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-22 border-t border-slate-800/60"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mb-10"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-violet-400 mb-2">
                Simple Workflow
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                How it works
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300/90">
                Three steps from rough idea in chat to production link in your
                inbox.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5 }}
                  className={`relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0D1021]/90 p-6 flex flex-col justify-between transition-colors ${item.borderHover}`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br ${item.glowClass} blur-2xl`}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br font-mono text-sm font-bold ${item.badgeClass}`}
                      >
                        {item.num}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300/90 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 6. What We Ship (Interactive 3-Tab Showcase + Clear Boundaries) */}
          <section
            id="what-we-ship"
            className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-22 border-t border-slate-800/60"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mb-10"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-pink-400 mb-2">
                Concrete 48-Hour Deliverables
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                What we ship
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300/90">
                Click through each track to preview real 48-hour tasks. Pick
                any scope to pre-fill your async brief.
              </p>
            </motion.div>

            <DeliverableTabs
              onSelectTaskScope={(category, prefillBrief) =>
                openModal({
                  taskType: category,
                  brief: prefillBrief,
                  plan: "sprint",
                })
              }
            />
          </section>

          {/* 7. Pricing Section (With Animated INR ₹ / USD $ Toggle) */}
          <section
            id="pricing"
            className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-22 border-t border-slate-800/60"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10"
            >
              <div className="max-w-xl">
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-2">
                  Transparent Fixed Pricing
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Simple plans in INR &amp; USD
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-300/90">
                  Start with a single 48-hour sprint or keep a dedicated async
                  build lane open every month.
                </p>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto">
                <span className="font-mono text-xs text-slate-400">
                  Currency:
                </span>
                <CurrencyToggle
                  currency={currency}
                  onChange={setCurrency}
                  layoutId="pricing-currency-pill"
                />
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {PRICING_PLANS.map((plan, idx) => {
                const isHighlighted = Boolean(plan.highlighted);

                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: idx * 0.1 }}
                    whileHover={{ y: -4 }}
                    className={
                      isHighlighted
                        ? "relative rounded-2xl p-[1.5px] bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 shadow-[0_0_55px_rgba(139,92,246,0.28)]"
                        : "relative rounded-2xl border border-slate-800/90 bg-[#0D1021]/90 hover:border-cyan-400/40 transition-colors"
                    }
                  >
                    <div className="relative h-full rounded-2xl bg-[#0D1021] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
                      {isHighlighted && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-violet-500/20 via-pink-500/15 to-cyan-500/10 blur-3xl"
                        />
                      )}

                      <div className="relative">
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <h3 className="font-display text-xl font-semibold text-white">
                            {plan.name}
                          </h3>
                          {plan.badge && (
                            <span
                              className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-medium ${
                                isHighlighted
                                  ? "border border-pink-400/40 bg-gradient-to-r from-violet-500/25 to-pink-500/25 text-pink-200"
                                  : "border border-cyan-400/30 bg-cyan-500/10 text-cyan-300"
                              }`}
                            >
                              {plan.badge}
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline gap-2 mb-3 min-h-[44px]">
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={`${plan.id}-${currency}`}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.2 }}
                              className={`font-display text-3xl sm:text-4xl font-bold tracking-tight tabular-nums ${
                                isHighlighted
                                  ? "bg-gradient-to-r from-cyan-300 via-white to-pink-300 bg-clip-text text-transparent"
                                  : "text-white"
                              }`}
                            >
                              {plan.price[currency]}
                            </motion.span>
                          </AnimatePresence>
                          <span className="font-mono text-sm text-slate-400">
                            {plan.cadence[currency]}
                          </span>
                        </div>

                        <p className="text-sm text-slate-300/90 leading-relaxed pb-6 mb-6 border-b border-slate-800/80">
                          <span className="text-white font-medium">
                            Best for:{" "}
                          </span>
                          {plan.bestFor}
                        </p>

                        <ul className="space-y-3 mb-8">
                          {plan.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm text-slate-200"
                            >
                              <span
                                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                  isHighlighted
                                    ? "bg-emerald-500/20 text-emerald-300"
                                    : "bg-cyan-500/15 text-cyan-300"
                                }`}
                              >
                                <CheckIcon className="w-3.5 h-3.5" />
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => openModal({ plan: plan.id })}
                        className={`relative overflow-hidden w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all ${
                          isHighlighted
                            ? "bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300 text-slate-950 shadow-[0_0_28px_rgba(6,182,212,0.3)] hover:brightness-110"
                            : "border border-slate-700 bg-[#070812] text-slate-100 hover:border-cyan-400/50 hover:bg-cyan-500/10"
                        }`}
                      >
                        {isHighlighted && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 w-12 bg-white/45 blur-[2px] animate-shimmer"
                          />
                        )}
                        <span className="relative">{plan.ctaLabel}</span>
                        <ArrowRightIcon className="relative w-4 h-4" />
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* 8. FAQ Accordion */}
          <section
            id="faq"
            className="scroll-mt-20 mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-22 border-t border-slate-800/60"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="mb-10"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-400 mb-2">
                Questions Answered Async
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Frequently asked questions
              </h2>
            </motion.div>

            <FaqAccordion />
          </section>

          {/* 9. High-Impact Closing CTA Banner */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5 }}
              className="relative rounded-3xl p-[1.5px] bg-gradient-to-r from-cyan-400/60 via-violet-500/60 to-pink-500/60 shadow-[0_0_65px_rgba(139,92,246,0.22)]"
            >
              <div className="relative overflow-hidden rounded-3xl bg-[#0D1021] px-6 py-12 sm:px-12 sm:py-16 text-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-28 left-1/4 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-28 right-1/4 h-72 w-72 rounded-full bg-pink-500/20 blur-3xl"
                />

                <div className="relative mx-auto max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 font-mono text-xs text-emerald-300 mb-5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    2 async slots open this week
                  </div>

                  <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                    Got a task sitting on your to-do list? Drop it in chat
                    today, see it live in{" "}
                    <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-violet-300 bg-clip-text text-transparent">
                      48 hours.
                    </span>
                  </h2>

                  <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openModal()}
                      className="relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 shadow-[0_0_28px_rgba(6,182,212,0.35)] hover:brightness-110 transition-all"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 w-12 bg-white/45 blur-[2px] animate-shimmer"
                      />
                      <ChatBubbleIcon className="relative w-4 h-4" />
                      <span className="relative">Start a Sprint in Chat</span>
                    </motion.button>

                    {/* Direct WhatsApp link uses WHATSAPP_BASE_URL from src/data/shipchat.ts (format: 91XXXXXXXXXX) */}
                    <motion.a
                      href={WHATSAPP_BASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#070812]/90 px-6 py-3.5 text-sm sm:text-base font-medium text-slate-100 hover:border-violet-400/60 hover:bg-violet-500/10 transition-colors"
                    >
                      <span>Message Directly on WhatsApp</span>
                      <ArrowRightIcon className="w-4 h-4 text-violet-300" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-slate-800/80 bg-[#070812]/90 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="inline-flex items-center gap-2 font-display font-semibold text-white">
                <ShipChatLogo className="w-5 h-5" />
                ShipChat
              </span>
              <span>
                © {new Date().getFullYear()} ShipChat Studio. All rights
                reserved.
              </span>
            </div>

            <p className="font-mono text-xs text-slate-400">
              Operating globally from IST — async across US, EU &amp; India
              timezones
            </p>

            <div className="flex items-center gap-5">
              {/* Contact placeholders configured in src/data/shipchat.ts (91XXXXXXXXXX & email) */}
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-violet-300 hover:text-violet-200 transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </footer>

        {/* Direct Async Start Modal */}
        <AsyncStartModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          currency={currency}
          initialPlan={modalPlan}
          initialTaskType={modalTaskType}
          initialBrief={modalBrief}
        />
      </div>
    </MotionConfig>
  );
}
