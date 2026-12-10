"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  COMPARISON_ROWS,
  CONTACT_EMAIL,
  Currency,
  FILTER_PILLS,
  HOW_IT_WORKS_STEPS,
  MetricItem,
  PlanId,
  PRICING_PLANS,
  SERVICE_SHOWCASE_CARDS,
  ServiceFilterId,
  STATS_METRICS,
  TaskCategoryId,
  WHATSAPP_BASE_URL,
} from "@/data/shipchat";
import { AsyncStartModal } from "./AsyncStartModal";
import { CurrencyToggle } from "./CurrencyToggle";
import { CustomCursor } from "./CustomCursor";
import { FaqAccordion } from "./FaqAccordion";
import { HeroCosmicStage } from "./HeroCosmicStage";
import {
  ArrowRightIcon,
  BoltIcon,
  ChatBubbleIcon,
  CheckIcon,
  CloseIcon,
  MenuIcon,
  Service3DBadgeIcon,
  ShipChatLogo,
  SparklesIcon,
  XIcon,
} from "./Icons";

function MetricDisplay({ metric }: { metric: MetricItem }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [displayNum, setDisplayNum] = useState<number>(
    metric.numericTarget ?? 0
  );

  useEffect(() => {
    if (!inView || metric.numericTarget === undefined) return;
    const target = metric.numericTarget;
    if (target === 0) {
      setDisplayNum(0);
      return;
    }

    let frame = 0;
    const totalFrames = 26;
    const interval = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(target * eased));
      if (frame >= totalFrames) clearInterval(interval);
    }, 24);

    return () => clearInterval(interval);
  }, [inView, metric.numericTarget]);

  return (
    <span
      ref={ref}
      className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r ${metric.accentClass} bg-clip-text text-transparent tabular-nums`}
    >
      {metric.numericTarget !== undefined
        ? `${displayNum}${metric.suffix ?? ""}`
        : metric.value}
    </span>
  );
}

const SPRING_HOVER = { type: "spring" as const, stiffness: 340, damping: 24 };

const NAV_LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#what-we-ship", label: "What We Ship" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function LandingPage() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [activeFilter, setActiveFilter] = useState<ServiceFilterId>("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    setMobileMenuOpen(false);
    setModalPlan(options?.plan ?? "sprint");
    setModalTaskType(options?.taskType ?? "web");
    setModalBrief(options?.brief ?? "");
    setModalOpen(true);
  };

  const handleFilterClick = (filterId: ServiceFilterId) => {
    setActiveFilter(filterId);
    const el = document.getElementById("what-we-ship");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const visibleCards =
    activeFilter === "all"
      ? SERVICE_SHOWCASE_CARDS
      : SERVICE_SHOWCASE_CARDS.filter((c) => c.filterKey === activeFilter);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen max-w-full overflow-x-clip bg-[#0D0A1E] text-slate-50">
        {/* Desktop-only Custom Dual-Layer Magnetic/Explore Cursor (>=1024px & fine pointer) */}
        <CustomCursor />

        {/* Top Luminous Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-300 shadow-[0_0_16px_rgba(167,139,250,0.75)]"
        />

        {/* Cosmic Mesh & Star-Grid Background (Clipped to Viewport) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-cosmic-mesh" />
          <div className="absolute inset-0 bg-star-grid opacity-55" />
        </div>

        {/* 1. Responsive Sticky Navbar */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D0A1E]/75 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 h-16">
            <a
              href="#"
              data-cursor="magnetic"
              className="inline-flex shrink-0 items-center gap-2 font-display font-bold tracking-tight text-white whitespace-nowrap"
            >
              <ShipChatLogo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
              <span className="text-base sm:text-lg">ShipChat</span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-cursor="magnetic"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              {/* Show Currency Toggle inline on md+; inside mobile drawer below md */}
              <div className="hidden md:block">
                <CurrencyToggle
                  currency={currency}
                  onChange={setCurrency}
                  size="sm"
                  layoutId="nav-currency-pill"
                />
              </div>

              <motion.button
                type="button"
                data-cursor="magnetic"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_HOVER}
                onClick={() => openModal()}
                className="relative overflow-hidden inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 px-3.5 py-2 sm:px-4 text-xs sm:text-sm font-bold text-slate-950 shadow-[0_8px_28px_-6px_rgba(167,139,250,0.55)] whitespace-nowrap min-h-[38px]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-10 bg-white/50 blur-[2px] animate-shimmer"
                />
                <span className="relative">Start via Chat</span>
                <span aria-hidden="true" className="relative">
                  →
                </span>
              </motion.button>

              {/* Mobile & Tablet Menu Toggle (< lg) */}
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 transition-colors"
              >
                {mobileMenuOpen ? (
                  <CloseIcon className="w-5 h-5" />
                ) : (
                  <MenuIcon className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile / Tablet Navigation Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-nav-drawer"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="lg:hidden overflow-hidden border-t border-white/10 bg-[#120E29]/95 backdrop-blur-2xl"
              >
                <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 space-y-3">
                  <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
                    {NAV_LINKS.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex min-h-[44px] items-center rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>

                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="font-mono text-xs text-slate-300">
                      Pricing currency:
                    </span>
                    <CurrencyToggle
                      currency={currency}
                      onChange={setCurrency}
                      size="sm"
                      layoutId="mobile-currency-pill"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main className="relative z-10">
          {/* 2. Hero Section (Responsive Split Stage) */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-14 sm:pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Hero Copy */}
              <div className="lg:col-span-6 min-w-0">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-amber-200 backdrop-blur-md mb-5"
                >
                  <SparklesIcon className="w-3.5 h-3.5 shrink-0 text-cyan-300" />
                  <span className="truncate">
                    ASYNC • ZERO CALLS • 48H DELIVERY
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08 }}
                  className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white"
                >
                  Ideas Shipped in{" "}
                  <span className="bg-gradient-to-r from-amber-200 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
                    48 Hours.
                  </span>{" "}
                  <span className="block sm:inline text-white/95">
                    Zero Calls.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.16 }}
                  className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
                >
                  Built for busy founders across India and globally (US/UK/EU).
                  Drop your brief via WhatsApp, Slack, or Linear—get
                  production-ready landing pages, UI sprints, and AI automations
                  at fixed upfront pricing.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.24 }}
                  className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
                >
                  <motion.button
                    type="button"
                    data-cursor="magnetic"
                    whileHover={{ y: -3, scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_HOVER}
                    onClick={() => openModal({ plan: "sprint" })}
                    className="relative overflow-hidden inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 px-7 py-3.5 text-sm sm:text-base font-bold text-slate-950 shadow-[0_16px_42px_-10px_rgba(167,139,250,0.65)]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 w-12 bg-white/55 blur-[2px] animate-shimmer"
                    />
                    <ChatBubbleIcon className="relative w-4 h-4 shrink-0" />
                    <span className="relative">Start via Chat →</span>
                  </motion.button>

                  <motion.a
                    href="#how-it-works"
                    data-cursor="magnetic"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_HOVER}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md hover:bg-white/10 transition-colors"
                  >
                    <span>See How It Works</span>
                    <ArrowRightIcon className="w-4 h-4 shrink-0 text-cyan-300" />
                  </motion.a>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.32 }}
                  className="mt-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <p className="font-mono text-xs text-slate-400">
                    Sprints from{" "}
                    <span className="text-amber-200 font-semibold">
                      {PRICING_PLANS[0].price[currency]}
                    </span>{" "}
                    one-time • Retainer{" "}
                    <span className="text-cyan-300 font-semibold">
                      {PRICING_PLANS[1].price[currency]}/mo
                    </span>
                  </p>
                  <div className="md:hidden">
                    <CurrencyToggle
                      currency={currency}
                      onChange={setCurrency}
                      size="sm"
                      layoutId="hero-mobile-currency-pill"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Right 3D Cosmic Visual Stage */}
              <motion.div
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="lg:col-span-6 min-w-0"
              >
                <HeroCosmicStage />
              </motion.div>
            </div>

            {/* Floating Pill-Shaped Quick Filter & SLA Bar Below Hero */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-8 sm:mt-10 glass-surface rounded-2xl md:rounded-full p-2.5 sm:px-3.5 sm:py-2.5 flex flex-wrap items-center justify-between gap-2"
            >
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {FILTER_PILLS.map((pill) => {
                  const isActive = activeFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      data-cursor="magnetic"
                      onClick={() => handleFilterClick(pill.id)}
                      className={`relative z-10 inline-flex min-h-[40px] items-center rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                        isActive
                          ? "text-slate-950 font-semibold"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-filter-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 shadow-[0_0_20px_rgba(167,139,250,0.45)]"
                        />
                      )}
                      {pill.label}
                    </button>
                  );
                })}
              </div>

              <div className="hidden md:flex items-center gap-2 pr-1">
                <span className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-medium text-emerald-200 whitespace-nowrap">
                  <BoltIcon className="w-3 h-3 text-emerald-300" />
                  48h Turnaround
                </span>
              </div>
            </motion.div>
          </section>

          {/* 3. What We Ship (Responsive 4-Card Glassmorphic Grid) */}
          <section
            id="what-we-ship"
            className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-cyan-300 mb-2">
                  What We Ship
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Scoped to ship in 48 hours
                </h2>
              </div>
              {activeFilter !== "all" && (
                <button
                  type="button"
                  data-cursor="magnetic"
                  onClick={() => setActiveFilter("all")}
                  className="self-start sm:self-auto inline-flex min-h-[40px] items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs text-slate-200 hover:bg-white/10 transition-colors"
                >
                  Show all 4 tracks ×
                </button>
              )}
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {visibleCards.map((card, idx) => (
                <motion.button
                  key={card.id}
                  type="button"
                  layout
                  data-cursor="explore"
                  data-cursor-text={card.cursorText}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ y: -7, scale: 1.02 }}
                  onClick={() =>
                    openModal({
                      plan: card.planId,
                      taskType: card.filterKey,
                      brief: `Interested in ${card.title}: `,
                    })
                  }
                  className="group glass-surface rounded-3xl p-5 sm:p-6 text-left flex flex-col justify-between transition-all hover:border-white/30 hover:shadow-[0_26px_64px_-14px_rgba(139,92,246,0.42)]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <Service3DBadgeIcon accent={card.accent} />
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
                        {card.turnaroundTag}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-4">
                      {card.summary}
                    </p>

                    <ul className="space-y-1.5 text-xs text-slate-400 mb-6">
                      {card.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-xs text-amber-200">
                    <span>Drop brief</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-transform group-hover:translate-x-1 group-hover:bg-white/15">
                      →
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Scope Guardrails Strip */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-[#15102E]/65 px-4 sm:px-5 py-3.5 backdrop-blur-md flex flex-col sm:flex-row sm:items-center gap-2.5 text-xs sm:text-sm text-slate-300">
              <span className="self-start sm:self-auto shrink-0 rounded-full border border-amber-300/35 bg-amber-400/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-200">
                Scope Boundary
              </span>
              <span>
                To guarantee 48h shipping, we exclude multi-month backend ERP
                builds, native mobile App Store deployments, and live phone/video
                support.
              </span>
            </div>
          </section>

          {/* 4. Stats & Async Proof Strip (2x2 on Mobile, 4x1 on sm+) */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="glass-surface rounded-3xl px-5 sm:px-6 py-7 sm:py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
            >
              {STATS_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <MetricDisplay metric={metric} />
                  <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-slate-300">
                    {metric.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </section>

          {/* 5. How It Works & Old Way vs. ShipChat */}
          <section
            id="how-it-works"
            className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mb-10"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-amber-200 mb-2">
                Async Workflow
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                How it works—zero meetings required
              </h2>
            </motion.div>

            {/* 3-Step Flow */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5, scale: 1.015 }}
                  className="glass-surface rounded-3xl p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} font-mono text-sm font-bold text-slate-950 mb-4 shadow-lg`}
                    >
                      {item.step}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Old Way vs ShipChat Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-rose-400/20 bg-[#140F2C]/65 p-5 sm:p-7 backdrop-blur-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                  <h3 className="font-display text-lg font-bold text-slate-200">
                    Traditional Agencies
                  </h3>
                  <span className="rounded-full border border-rose-400/30 bg-rose-500/15 px-2.5 py-0.5 font-mono text-[11px] text-rose-200">
                    Slow &amp; Call-Heavy
                  </span>
                </div>
                <ul className="space-y-4">
                  {COMPARISON_ROWS.map((row) => (
                    <li key={row.dimension} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-500/20 text-rose-300">
                        <XIcon className="w-3.5 h-3.5" />
                      </span>
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {row.dimension}
                        </p>
                        <p className="text-sm text-slate-300 mt-0.5">
                          {row.oldWay}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-200/50 via-violet-400/55 to-cyan-400/55 shadow-[0_24px_60px_-14px_rgba(139,92,246,0.35)]"
              >
                <div className="h-full rounded-[22px] bg-[#161135]/95 p-5 sm:p-7 backdrop-blur-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                    <h3 className="font-display text-lg font-bold text-white">
                      ShipChat Studio
                    </h3>
                    <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
                      48h Async Cadence
                    </span>
                  </div>
                  <ul className="space-y-4">
                    {COMPARISON_ROWS.map((row) => (
                      <li key={row.dimension} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                          <CheckIcon className="w-3.5 h-3.5" />
                        </span>
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                            {row.dimension}
                          </p>
                          <p className="text-sm text-white mt-0.5">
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

          {/* 6. Pricing Cards (₹ INR / $ USD Toggle) */}
          <section
            id="pricing"
            className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10"
            >
              <div className="max-w-xl">
                <p className="font-mono text-xs uppercase tracking-wider text-cyan-300 mb-2">
                  Transparent Dual-Currency Pricing
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Fixed pricing in ₹ INR &amp; $ USD
                </h2>
              </div>

              <div className="flex items-center gap-3 self-start sm:self-auto">
                <span className="font-mono text-xs text-slate-300">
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
                    data-cursor="explore"
                    data-cursor-text={isHighlighted ? "Start Chat" : "48h Sprint →"}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -6, scale: 1.015 }}
                    className={
                      isHighlighted
                        ? "relative rounded-3xl p-[2px] bg-gradient-to-br from-amber-200 via-violet-400 to-cyan-300 shadow-[0_28px_75px_-16px_rgba(167,139,250,0.52)]"
                        : "glass-surface rounded-3xl transition-all hover:border-white/30"
                    }
                  >
                    <div
                      className={`h-full rounded-[22px] p-5 sm:p-8 flex flex-col justify-between ${
                        isHighlighted ? "bg-[#161135]/95 backdrop-blur-2xl" : ""
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                          <h3 className="font-display text-xl font-bold text-white">
                            {plan.name}
                          </h3>
                          {plan.badge && (
                            <span
                              className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-bold ${
                                isHighlighted
                                  ? "bg-gradient-to-r from-amber-200 to-cyan-200 text-slate-950"
                                  : "border border-white/15 bg-white/10 text-slate-200"
                              }`}
                            >
                              {plan.badge}
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline gap-2 mb-3 min-h-[46px]">
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={`${plan.id}-${currency}`}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              transition={{ duration: 0.2 }}
                              className={`font-display text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums ${
                                isHighlighted
                                  ? "bg-gradient-to-r from-amber-200 via-white to-cyan-200 bg-clip-text text-transparent"
                                  : "text-white"
                              }`}
                            >
                              {plan.price[currency]}
                            </motion.span>
                          </AnimatePresence>
                          <span className="font-mono text-sm text-slate-300">
                            {plan.cadence[currency]}
                          </span>
                        </div>

                        <p className="text-sm text-slate-300 leading-relaxed pb-6 mb-6 border-b border-white/10">
                          <span className="text-white font-semibold">
                            Best for:{" "}
                          </span>
                          {plan.bestFor}
                        </p>

                        <ul className="space-y-3 mb-8">
                          {plan.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm text-slate-100"
                            >
                              <span
                                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                  isHighlighted
                                    ? "bg-emerald-400/20 text-emerald-300"
                                    : "bg-cyan-400/20 text-cyan-300"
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
                        data-cursor="magnetic"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        transition={SPRING_HOVER}
                        onClick={() => openModal({ plan: plan.id })}
                        className={`relative overflow-hidden w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold transition-all ${
                          isHighlighted
                            ? "bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 text-slate-950 shadow-[0_14px_34px_-8px_rgba(167,139,250,0.6)]"
                            : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                        }`}
                      >
                        {isHighlighted && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 w-12 bg-white/55 blur-[2px] animate-shimmer"
                          />
                        )}
                        <span className="relative">{plan.ctaLabel}</span>
                        <ArrowRightIcon className="relative w-4 h-4 shrink-0" />
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* 7. Bottom CTA Banner */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[26px] sm:rounded-[30px] p-[1.5px] bg-gradient-to-r from-violet-400/60 via-amber-200/50 to-cyan-400/60 shadow-[0_28px_80px_-16px_rgba(139,92,246,0.45)]"
            >
              <div className="relative overflow-hidden rounded-[25px] sm:rounded-[29px] bg-gradient-to-br from-[#23194F] via-[#17113A] to-[#0E0B22] px-5 py-10 sm:px-14 sm:py-16 text-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 left-1/4 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-violet-500/25 blur-[90px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 right-1/4 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-amber-300/20 blur-[90px]"
                />

                <div className="relative mx-auto max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 font-mono text-xs text-emerald-200 mb-5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    2 async slots open this week
                  </span>

                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                    Bring Your Product Ideas to Life—{" "}
                    <span className="bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 bg-clip-text text-transparent">
                      Without a Single Call.
                    </span>
                  </h2>

                  <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
                    <motion.button
                      type="button"
                      data-cursor="magnetic"
                      whileHover={{ y: -3, scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_HOVER}
                      onClick={() => openModal()}
                      className="relative overflow-hidden w-full sm:w-auto inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 px-7 py-3.5 text-sm sm:text-base font-bold text-slate-950 shadow-[0_14px_34px_-6px_rgba(167,139,250,0.6)]"
                    >
                      <ChatBubbleIcon className="w-4 h-4 shrink-0" />
                      <span>Get in Touch via Chat →</span>
                    </motion.button>

                    {/* Direct WhatsApp link uses WHATSAPP_BASE_URL from src/data/shipchat.ts (format: 91XXXXXXXXXX) */}
                    <motion.a
                      href={WHATSAPP_BASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="magnetic"
                      whileHover={{ y: -3, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={SPRING_HOVER}
                      className="w-full sm:w-auto inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md hover:bg-white/15 transition-colors"
                    >
                      <span>WhatsApp Directly</span>
                      <ArrowRightIcon className="w-4 h-4 shrink-0 text-amber-200" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* FAQ Accordion */}
          <section
            id="faq"
            className="scroll-mt-24 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="mb-8 text-center"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-amber-200 mb-2">
                Questions Answered Async
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Frequently asked questions
              </h2>
            </motion.div>

            <FaqAccordion />
          </section>
        </main>

        {/* Responsive 4-Column Footer */}
        <footer className="relative z-10 border-t border-white/10 bg-[#0A0718]/85 backdrop-blur-xl">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs sm:text-sm text-slate-400">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 font-display text-base font-bold text-white">
                <ShipChatLogo className="w-6 h-6" />
                ShipChat
              </span>
              <p className="text-xs text-slate-400 leading-relaxed">
                100% asynchronous, zero-meeting productized engineering &amp;
                automation studio.
              </p>
              <p className="text-xs text-slate-500">
                © {new Date().getFullYear()} ShipChat Studio.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                Navigate
              </p>
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      data-cursor="magnetic"
                      className="inline-flex min-h-[36px] items-center text-slate-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                Global Hours
              </p>
              <p className="font-mono text-xs text-slate-300 leading-relaxed">
                Operating globally from IST — async across US, EU &amp; India
                timezones.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                Direct Async Contact
              </p>
              {/* Contact placeholders configured in src/data/shipchat.ts (format: 91XXXXXXXXXX & email) */}
              <div className="flex flex-col items-start gap-1 font-semibold">
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="magnetic"
                  className="inline-flex min-h-[38px] items-center text-cyan-300 hover:text-cyan-200 transition-colors"
                >
                  WhatsApp Chat →
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  data-cursor="magnetic"
                  className="inline-flex min-h-[38px] items-center text-amber-200 hover:text-amber-100 transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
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
