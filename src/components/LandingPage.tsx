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
    cardClass:
      "border-cyan-200 bg-gradient-to-br from-cyan-50/95 to-white shadow-[0_12px_28px_-12px_rgba(6,182,212,0.3)]",
    iconClass: "bg-cyan-500 text-white",
  },
  {
    label: "48-Hr Turnaround",
    cardClass:
      "border-violet-200 bg-gradient-to-br from-violet-50/95 to-white shadow-[0_12px_28px_-12px_rgba(139,92,246,0.3)]",
    iconClass: "bg-violet-600 text-white",
  },
  {
    label: "Fixed Upfront Pricing",
    cardClass:
      "border-pink-200 bg-gradient-to-br from-pink-50/95 to-white shadow-[0_12px_28px_-12px_rgba(236,72,153,0.28)]",
    iconClass: "bg-pink-500 text-white",
  },
  {
    label: "Pause or Cancel Anytime",
    cardClass:
      "border-amber-200 bg-gradient-to-br from-amber-50/95 to-white shadow-[0_12px_28px_-12px_rgba(245,158,11,0.28)]",
    iconClass: "bg-amber-500 text-white",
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
      "from-cyan-500 to-blue-600 text-white shadow-[0_12px_26px_-6px_rgba(6,182,212,0.55)]",
    cardClass:
      "border-cyan-200/90 hover:border-cyan-400 hover:shadow-[0_24px_50px_-14px_rgba(6,182,212,0.3)]",
    orbClass: "from-cyan-400/25 via-sky-300/10 to-transparent",
  },
  {
    step: "Step 02",
    num: "02",
    title: "Drop Your Brief in Chat",
    description:
      "Share a voice note, Loom video, Figma link, or rough bullet points on WhatsApp, Slack, or your dedicated board.",
    badgeClass:
      "from-violet-600 to-pink-500 text-white shadow-[0_12px_26px_-6px_rgba(139,92,246,0.55)]",
    cardClass:
      "border-violet-200/90 hover:border-pink-400 hover:shadow-[0_24px_50px_-14px_rgba(139,92,246,0.3)]",
    orbClass: "from-violet-400/25 via-pink-300/10 to-transparent",
  },
  {
    step: "Step 03",
    num: "03",
    title: "Review Shipped Work in 48 Hours",
    description:
      "Get a live staging link or pull request within 48 hours. Request unlimited async revisions until it is right.",
    badgeClass:
      "from-amber-500 via-orange-500 to-pink-500 text-white shadow-[0_12px_26px_-6px_rgba(245,158,11,0.55)]",
    cardClass:
      "border-amber-200/90 hover:border-orange-400 hover:shadow-[0_24px_50px_-14px_rgba(245,158,11,0.3)]",
    orbClass: "from-amber-400/25 via-orange-300/10 to-transparent",
  },
];

const SPRING_HOVER = { type: "spring" as const, stiffness: 360, damping: 22 };

export function LandingPage() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPlan, setModalPlan] = useState<PlanId>("sprint");
  const [modalTaskType, setModalTaskType] = useState<TaskCategoryId>("web");
  const [modalBrief, setModalBrief] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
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
      <div className="relative min-h-screen bg-[#FAF8FF] text-[#0F1021] overflow-x-clip">
        {/* 1. Top Rainbow Gradient Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-gradient-to-r from-cyan-500 via-violet-500 via-pink-500 to-amber-500 shadow-[0_2px_14px_rgba(139,92,246,0.55)]"
        />

        {/* Subtle Bright Dot + Grid Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-bright-canvas-pattern"
        />

        {/* Vivid Floating Ambient Color Blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-36 -left-32 h-[480px] w-[480px] rounded-full bg-cyan-400/25 blur-[110px] animate-blob-a"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-16 -right-36 h-[500px] w-[500px] rounded-full bg-violet-500/22 blur-[120px] animate-blob-b"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-[42%] -left-28 h-[420px] w-[420px] rounded-full bg-pink-400/20 blur-[120px] animate-blob-c"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 right-1/4 h-[420px] w-[420px] rounded-full bg-amber-300/25 blur-[120px] animate-blob-a"
        />

        {/* Sticky Glassmorphic Navbar */}
        <header className="sticky top-0 z-40 border-b border-violet-200/60 bg-[#FAF8FF]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 font-display font-extrabold tracking-tight text-[#0F1021]"
            >
              <ShipChatLogo className="w-8 h-8 drop-shadow-[0_6px_14px_rgba(124,58,237,0.35)]" />
              <span className="text-xl bg-gradient-to-r from-[#0F1021] via-violet-900 to-cyan-800 bg-clip-text text-transparent">
                ShipChat
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
            >
              <a
                href="#how-it-works"
                className="hover:text-cyan-600 transition-colors"
              >
                How it works
              </a>
              <a
                href="#what-we-ship"
                className="hover:text-violet-600 transition-colors"
              >
                What we ship
              </a>
              <a
                href="#pricing"
                className="hover:text-pink-600 transition-colors"
              >
                Pricing
              </a>
              <a
                href="#faq"
                className="hover:text-amber-600 transition-colors"
              >
                FAQ
              </a>
            </nav>

            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_HOVER}
              onClick={() => openModal()}
              className="relative overflow-hidden inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-violet-600 to-pink-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_26px_-6px_rgba(139,92,246,0.55)] hover:shadow-[0_14px_32px_-6px_rgba(236,72,153,0.6)] transition-shadow"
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
          {/* 2. Staggered High-Energy Hero Section */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-14 sm:pt-16 sm:pb-20">
            <div className="flex flex-col items-start">
              {/* Status Pill + Dual-Currency Toggle */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-wrap items-center justify-between gap-3 w-full mb-7"
              >
                <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-300 bg-white/95 px-4 py-1.5 text-xs font-mono font-semibold text-emerald-700 shadow-[0_8px_24px_-6px_rgba(16,185,129,0.3)]">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"
                  />
                  <span>2 async slots open for this week</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="hidden sm:inline font-mono text-xs font-semibold text-slate-600">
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
                {/* Left Hero Copy */}
                <div className="lg:col-span-7">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/90 px-3.5 py-1 font-mono text-xs font-semibold text-violet-700 mb-4"
                  >
                    <SparklesIcon className="w-3.5 h-3.5 text-pink-500" />
                    <span>
                      Skip the Zoom calls. Drop a chat, get shipped work in 48
                      hours.
                    </span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.16 }}
                    className="font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.05] text-[#0F1021]"
                  >
                    Your async tech &amp; web partner.{" "}
                    <span className="bg-gradient-to-r from-cyan-500 via-violet-600 to-pink-500 bg-clip-text text-transparent">
                      Zero meetings.
                    </span>{" "}
                    <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 bg-clip-text text-transparent">
                      48-hour delivery.
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.24 }}
                    className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl"
                  >
                    Stop explaining your project on 45-minute Zoom calls. Send
                    your requirements on WhatsApp, Slack, or Trello—we build and
                    ship production-ready landing pages, UI fixes, and
                    automations while you sleep.
                  </motion.p>

                  {/* Primary & Secondary CTAs with Spring Lift + Glow Shadows */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.32 }}
                    className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ y: -4, scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_HOVER}
                      onClick={() => openModal({ plan: "sprint" })}
                      className="relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-violet-600 to-pink-500 px-7 py-4 text-sm sm:text-base font-bold text-white shadow-[0_16px_38px_-8px_rgba(139,92,246,0.6)] hover:shadow-[0_22px_46px_-8px_rgba(236,72,153,0.65)] transition-shadow"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 w-14 bg-white/40 blur-[2px] animate-shimmer"
                      />
                      <ChatBubbleIcon className="relative w-4 h-4" />
                      <span className="relative">Start a Sprint in Chat</span>
                    </motion.button>

                    <motion.a
                      href="#what-we-ship"
                      whileHover={{ y: -4, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_HOVER}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-cyan-200 bg-white/95 px-6 py-4 text-sm sm:text-base font-bold text-[#0F1021] shadow-[0_14px_30px_-10px_rgba(6,182,212,0.28)] hover:border-cyan-400 hover:shadow-[0_18px_36px_-10px_rgba(6,182,212,0.4)] transition-all"
                    >
                      <span>See What We Ship</span>
                      <ArrowRightIcon className="w-4 h-4 text-cyan-600" />
                    </motion.a>
                  </motion.div>

                  {/* Live Animated Currency Teaser */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-600"
                  >
                    <span>Sprints from</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`hero-sprint-${currency}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="rounded-md bg-cyan-100/80 px-2 py-0.5 text-cyan-800 font-bold tabular-nums"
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
                        className="rounded-md bg-violet-100/80 px-2 py-0.5 text-violet-800 font-bold tabular-nums"
                      >
                        {retainerPrice}/mo
                      </motion.span>
                    </AnimatePresence>
                  </motion.div>
                </div>

                {/* Right Live Interactive Preview Card */}
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.22 }}
                  className="lg:col-span-5"
                >
                  <HeroAsyncPreview />
                </motion.div>
              </div>

              {/* Colorful Trust Strip */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.46 }}
                className="mt-12 w-full grid grid-cols-2 lg:grid-cols-4 gap-3.5"
              >
                {TRUST_BADGES.map((badge) => (
                  <motion.div
                    key={badge.label}
                    whileHover={{ y: -3, scale: 1.02 }}
                    transition={SPRING_HOVER}
                    className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs sm:text-sm ${badge.cardClass}`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${badge.iconClass}`}
                    >
                      <CheckIcon className="w-3.5 h-3.5" />
                    </span>
                    <span className="font-semibold text-[#0F1021]">
                      {badge.label}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* 3. Continuous Marquee Strip for "48h Shipped" Tasks */}
          <section
            aria-label="Recent 48-hour async deliverables"
            className="border-y border-violet-200/70 bg-white/80 py-4 backdrop-blur-md shadow-[0_8px_30px_-12px_rgba(139,92,246,0.12)]"
          >
            <div className="marquee-mask pause-on-hover overflow-hidden">
              <div className="flex w-max items-center gap-3.5 animate-marquee">
                {[...SHIPPED_MARQUEE_ITEMS, ...SHIPPED_MARQUEE_ITEMS].map(
                  (item, index) => (
                    <div
                      key={`${item.label}-${index}`}
                      className={`inline-flex items-center gap-2.5 rounded-full border bg-gradient-to-r px-4 py-1.5 font-mono text-xs font-semibold whitespace-nowrap shadow-sm ${item.gradient}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${item.dot}`}
                      />
                      <span>{item.label}</span>
                      <span className="opacity-40">•</span>
                      <span className="font-bold">{item.status}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </section>

          {/* 4. Comparison Block ("Old Agency Way vs. ShipChat") */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mb-10"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-violet-600 mb-2">
                Why Async Wins
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1021]">
                Old Agency Way vs.{" "}
                <span className="bg-gradient-to-r from-cyan-500 via-violet-600 to-pink-500 bg-clip-text text-transparent">
                  ShipChat
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Traditional freelancers and agencies optimize for billable hours
                and status meetings. We optimize for shipped commits.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Old Agency Way Card */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="rounded-3xl border border-rose-200 bg-gradient-to-b from-rose-50/70 to-white p-6 sm:p-8 shadow-[0_18px_40px_-14px_rgba(244,63,94,0.16)] transition-shadow"
              >
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-rose-200/70">
                  <h3 className="font-display text-lg font-bold text-slate-800">
                    Traditional Freelancers &amp; Agencies
                  </h3>
                  <span className="rounded-full border border-rose-200 bg-rose-100 px-3 py-0.5 font-mono text-[11px] font-semibold text-rose-700">
                    Slow &amp; Call-Heavy
                  </span>
                </div>
                <ul className="space-y-4">
                  {COMPARISON_ROWS.map((row) => (
                    <li key={row.dimension} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                        <XIcon className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-rose-600/80">
                          {row.dimension}
                        </p>
                        <p className="text-sm text-slate-600 mt-0.5">
                          {row.oldWay}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* ShipChat Studio Card */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: 0.08 }}
                whileHover={{ y: -5, scale: 1.015 }}
                className="relative rounded-3xl p-[2px] bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 shadow-[0_24px_56px_-14px_rgba(139,92,246,0.34)]"
              >
                <div className="h-full rounded-[22px] bg-white p-6 sm:p-8">
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                    <h3 className="font-display text-lg font-bold text-[#0F1021]">
                      ShipChat Studio
                    </h3>
                    <span className="rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-3 py-0.5 font-mono text-[11px] font-bold text-white shadow-sm">
                      48-Hr Cadence
                    </span>
                  </div>
                  <ul className="space-y-4">
                    {COMPARISON_ROWS.map((row) => (
                      <li key={row.dimension} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-white">
                          <CheckIcon className="w-3.5 h-3.5" />
                        </span>
                        <div>
                          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-violet-600">
                            {row.dimension}
                          </p>
                          <p className="text-sm font-medium text-slate-800 mt-0.5">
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

          {/* 5. How It Works (3-Step Cards with Spring Lift & Glow) */}
          <section
            id="how-it-works"
            className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 border-t border-violet-200/60"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mb-10"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-600 mb-2">
                Simple Workflow
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1021]">
                How it works
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Three steps from rough idea in chat to production link in your
                inbox.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 22, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className={`relative overflow-hidden rounded-3xl border bg-white/95 p-6 sm:p-7 flex flex-col justify-between shadow-[0_16px_38px_-14px_rgba(15,16,33,0.1)] transition-all duration-200 ${item.cardClass}`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br ${item.orbClass} blur-2xl`}
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br font-mono text-sm font-extrabold ${item.badgeClass}`}
                      >
                        {item.num}
                      </span>
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0F1021] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 6. What We Ship (3 Interactive Category Tabs + Clear Scope Boundaries) */}
          <section
            id="what-we-ship"
            className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 border-t border-violet-200/60"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mb-10"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-pink-600 mb-2">
                Concrete 48-Hour Deliverables
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1021]">
                What we ship
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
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

          {/* 7. Pricing Section (INR ₹ / USD $ Toggle + Spring Lift + Glow Shadows) */}
          <section
            id="pricing"
            className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 border-t border-violet-200/60"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10"
            >
              <div className="max-w-xl">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
                  Transparent Fixed Pricing
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1021]">
                  Simple plans in INR &amp; USD
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600">
                  Start with a single 48-hour sprint or keep a dedicated async
                  build lane open every month.
                </p>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto">
                <span className="font-mono text-xs font-semibold text-slate-600">
                  Currency:
                </span>
                <CurrencyToggle
                  currency={currency}
                  onChange={setCurrency}
                  layoutId="pricing-currency-pill"
                />
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
              {PRICING_PLANS.map((plan, idx) => {
                const isHighlighted = Boolean(plan.highlighted);

                return (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -6, scale: 1.015 }}
                    className={
                      isHighlighted
                        ? "relative rounded-3xl p-[2px] bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 shadow-[0_28px_70px_-14px_rgba(139,92,246,0.42)] hover:shadow-[0_32px_80px_-12px_rgba(236,72,153,0.48)] transition-shadow"
                        : "relative rounded-3xl border border-cyan-200 bg-white/95 shadow-[0_20px_50px_-14px_rgba(6,182,212,0.22)] hover:border-cyan-400 hover:shadow-[0_26px_60px_-12px_rgba(6,182,212,0.34)] transition-all"
                    }
                  >
                    <div className="relative h-full rounded-[22px] bg-white p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
                      {isHighlighted && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-violet-400/20 via-pink-400/15 to-cyan-300/15 blur-3xl"
                        />
                      )}

                      <div className="relative">
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <h3 className="font-display text-xl font-bold text-[#0F1021]">
                            {plan.name}
                          </h3>
                          {plan.badge && (
                            <span
                              className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
                                isHighlighted
                                  ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-sm"
                                  : "border border-cyan-200 bg-cyan-50 text-cyan-700"
                              }`}
                            >
                              {plan.badge}
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline gap-2 mb-3 min-h-[48px]">
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={`${plan.id}-${currency}`}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.2 }}
                              className={`font-display text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums ${
                                isHighlighted
                                  ? "bg-gradient-to-r from-cyan-600 via-violet-600 to-pink-500 bg-clip-text text-transparent"
                                  : "text-[#0F1021]"
                              }`}
                            >
                              {plan.price[currency]}
                            </motion.span>
                          </AnimatePresence>
                          <span className="font-mono text-sm font-medium text-slate-500">
                            {plan.cadence[currency]}
                          </span>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed pb-6 mb-6 border-b border-slate-100">
                          <span className="text-[#0F1021] font-bold">
                            Best for:{" "}
                          </span>
                          {plan.bestFor}
                        </p>

                        <ul className="space-y-3 mb-8">
                          {plan.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                            >
                              <span
                                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                  isHighlighted
                                    ? "bg-gradient-to-br from-violet-600 to-pink-500 text-white"
                                    : "bg-cyan-500 text-white"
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
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_HOVER}
                        onClick={() => openModal({ plan: plan.id })}
                        className={`relative overflow-hidden w-full inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-bold transition-all ${
                          isHighlighted
                            ? "bg-gradient-to-r from-cyan-500 via-violet-600 to-pink-500 text-white shadow-[0_14px_34px_-6px_rgba(139,92,246,0.6)] hover:shadow-[0_18px_40px_-6px_rgba(236,72,153,0.65)]"
                            : "bg-[#0F1021] text-white shadow-[0_12px_28px_-8px_rgba(15,16,33,0.35)] hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-600"
                        }`}
                      >
                        {isHighlighted && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 w-14 bg-white/40 blur-[2px] animate-shimmer"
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
            className="scroll-mt-20 mx-auto max-w-4xl px-4 sm:px-6 py-16 sm:py-24 border-t border-violet-200/60"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="mb-10"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-violet-600 mb-2">
                Questions Answered Async
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F1021]">
                Frequently asked questions
              </h2>
            </motion.div>

            <FaqAccordion />
          </section>

          {/* 9. High-Energy Colorful Closing CTA Banner */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-4 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500 via-violet-600 to-pink-500 p-8 sm:p-14 text-center shadow-[0_30px_80px_-14px_rgba(139,92,246,0.5)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-amber-300/35 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-cyan-300/35 blur-3xl"
              />

              <div className="relative mx-auto max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-md mb-5">
                  <span className="h-2 w-2 rounded-full bg-emerald-300 animate-pulse" />
                  2 async slots open this week
                </div>

                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                  Got a task sitting on your to-do list? Drop it in chat today,
                  see it live in 48 hours.
                </h2>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_HOVER}
                    onClick={() => openModal()}
                    className="relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm sm:text-base font-bold text-[#0F1021] shadow-[0_18px_40px_-10px_rgba(15,16,33,0.4)]"
                  >
                    <ChatBubbleIcon className="w-4 h-4 text-violet-600" />
                    <span>Start a Sprint in Chat</span>
                  </motion.button>

                  {/* Direct WhatsApp link uses WHATSAPP_BASE_URL from src/data/shipchat.ts (format: 91XXXXXXXXXX) */}
                  <motion.a
                    href={WHATSAPP_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_HOVER}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl border border-white/40 bg-white/15 px-6 py-4 text-sm sm:text-base font-bold text-white backdrop-blur-md hover:bg-white/25 transition-colors"
                  >
                    <span>Message Directly on WhatsApp</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </section>
        </main>

        {/* Bright Minimal Footer */}
        <footer className="relative z-10 border-t border-violet-200/70 bg-white/80 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="inline-flex items-center gap-2 font-display font-bold text-[#0F1021]">
                <ShipChatLogo className="w-6 h-6" />
                ShipChat
              </span>
              <span>
                © {new Date().getFullYear()} ShipChat Studio. All rights
                reserved.
              </span>
            </div>

            <p className="font-mono text-xs text-slate-500">
              Operating globally from IST — async across US, EU &amp; India
              timezones
            </p>

            <div className="flex items-center gap-5 font-semibold">
              {/* Contact placeholders configured in src/data/shipchat.ts (format: 91XXXXXXXXXX & email) */}
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-700 hover:text-cyan-500 transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-violet-700 hover:text-pink-600 transition-colors"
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
