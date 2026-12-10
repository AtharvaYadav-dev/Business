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
  buildWhatsAppBriefUrl,
  CONTACT_EMAIL,
  Currency,
  FILTER_PILLS,
  getComparisonRows,
  getStatsMetrics,
  HOW_IT_WORKS_STEPS,
  MetricItem,
  PlanId,
  PRICING_PLANS,
  SERVICE_SHOWCASE_CARDS,
  ServiceFilterId,
  SHIPPED_PROOF_EXAMPLES,
  ShippedProofExample,
  TaskCategoryId,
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
import { ProofPreviewModal } from "./ProofPreviewModal";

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
    const totalFrames = 24;
    const startVal = Math.round(target * 0.4);
    const interval = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(startVal + (target - startVal) * eased));
      if (frame >= totalFrames) clearInterval(interval);
    }, 22);

    return () => clearInterval(interval);
  }, [inView, metric.numericTarget]);

  return (
    <span
      ref={ref}
      className={`block font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums ${metric.colorClass}`}
    >
      {metric.numericTarget !== undefined
        ? `${displayNum}${metric.suffix ?? ""}`
        : metric.value}
    </span>
  );
}

const SPRING_HOVER = { type: "spring" as const, stiffness: 340, damping: 24 };

const NAV_LINKS = [
  { href: "#what-we-ship", id: "what-we-ship", label: "What We Ship" },
  { href: "#how-it-works", id: "how-it-works", label: "How It Works" },
  { href: "#pricing", id: "pricing", label: "Pricing" },
  { href: "#faq", id: "faq", label: "FAQ" },
];

export function LandingPage() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [activeFilter, setActiveFilter] = useState<ServiceFilterId>("all");
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPlan, setModalPlan] = useState<PlanId>("sprint");
  const [modalTaskType, setModalTaskType] = useState<TaskCategoryId>("web");
  const [modalBrief, setModalBrief] = useState("");
  const [previewExample, setPreviewExample] =
    useState<ShippedProofExample | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Lightweight IntersectionObserver scroll-spy syncing active nav & URL hash
  useEffect(() => {
    const trackedIds = [
      "hero",
      "what-we-ship",
      "how-it-works",
      "pricing",
      "faq",
      "site-footer",
    ];
    const navSectionIds = new Set([
      "what-we-ship",
      "how-it-works",
      "pricing",
      "faq",
    ]);
    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (visibleRatios.size === 0) return;

        // Pick the currently most-centered/visible tracked block
        let bestId = "";
        let bestRatio = -1;
        visibleRatios.forEach((ratio, id) => {
          if (ratio >= bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        const nextSection = navSectionIds.has(bestId) ? bestId : "";
        setActiveSection((prev) => {
          if (prev !== nextSection) {
            const targetUrl = nextSection
              ? `#${nextSection}`
              : window.location.pathname;
            if (window.location.hash !== (nextSection ? `#${nextSection}` : "")) {
              window.history.replaceState(null, "", targetUrl);
            }
          }
          return nextSection;
        });
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    for (const id of trackedIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  };

  const openModal = (options?: {
    plan?: PlanId;
    taskType?: TaskCategoryId;
    brief?: string;
  }) => {
    setMobileMenuOpen(false);
    setPreviewExample(null);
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
      setActiveSection("what-we-ship");
      window.history.replaceState(null, "", "#what-we-ship");
    }
  };

  const visibleCards = SERVICE_SHOWCASE_CARDS.filter((c) =>
    c.filterMatch.includes(activeFilter)
  );

  const visibleProofExamples = SHIPPED_PROOF_EXAMPLES.filter(
    (p) =>
      p.showInProofGrid &&
      (activeFilter === "all" || p.filterKey === activeFilter)
  );

  const openPreviewById = (previewId: string) => {
    const found = SHIPPED_PROOF_EXAMPLES.find((p) => p.id === previewId);
    if (found) setPreviewExample(found);
  };

  const statsMetrics = getStatsMetrics(currency);
  const comparisonRows = getComparisonRows(currency);
  const directWhatsAppUrl = buildWhatsAppBriefUrl({
    currency,
    plan: "sprint",
    taskLabel: "48h Web / UI / Automation Sprint",
  });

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

        {/* Toned-down Cosmic Mesh & Star-Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-cosmic-mesh opacity-45" />
          <div className="absolute inset-0 bg-star-grid opacity-40" />
        </div>

        {/* 1. Responsive Sticky Navbar */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D0A1E]/85 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 h-16">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                setActiveSection("");
                window.history.replaceState(null, "", window.location.pathname);
              }}
              data-cursor="magnetic"
              className="inline-flex shrink-0 items-center gap-2 font-display font-bold tracking-tight text-white whitespace-nowrap"
            >
              <ShipChatLogo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
              <span className="text-base sm:text-lg">ShipChat</span>
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.id)}
                    data-cursor="magnetic"
                    className={`transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-cyan-300 font-semibold"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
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

              <button
                type="button"
                aria-label={
                  mobileMenuOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
                }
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

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-nav-drawer"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
                className="lg:hidden overflow-hidden border-t border-white/10 bg-[#100C26]/95 backdrop-blur-2xl"
              >
                <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 space-y-3">
                  <nav
                    aria-label="Mobile navigation"
                    className="grid grid-cols-2 gap-2"
                  >
                    {NAV_LINKS.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => scrollToSection(e, link.id)}
                        className={`flex min-h-[44px] items-center rounded-xl border px-4 text-sm font-medium transition-colors ${
                          activeSection === link.id
                            ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                            : "border-white/10 bg-white/5 text-slate-100 hover:bg-white/10 hover:text-white"
                        }`}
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
          {/* 2. Hero Section */}
          <section
            id="hero"
            className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-14 sm:pb-16"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 min-w-0">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-[#141030]/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-amber-200 mb-5"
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
                  <span className="block sm:inline text-white">
                    Zero Calls.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.16 }}
                  className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl"
                >
                  Direct async execution for busy founders in India and
                  globally (US/UK/EU). Drop your brief on WhatsApp, Slack, or
                  Linear—get production-ready landing pages, UI sprints, and AI
                  automations at fixed upfront pricing.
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
                    onClick={(e) => scrollToSection(e, "how-it-works")}
                    data-cursor="magnetic"
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={SPRING_HOVER}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md hover:bg-white/15 transition-colors"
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
                  <p className="font-mono text-xs text-slate-300">
                    Sprints from{" "}
                    <motion.span
                      key={`hero-p1-${currency}`}
                      initial={{ opacity: 0.35, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-block text-amber-200 font-semibold tabular-nums"
                    >
                      {PRICING_PLANS[0].price[currency]}
                    </motion.span>{" "}
                    one-time • Retainer{" "}
                    <motion.span
                      key={`hero-p2-${currency}`}
                      initial={{ opacity: 0.35, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16 }}
                      className="inline-block text-cyan-300 font-semibold tabular-nums"
                    >
                      {PRICING_PLANS[1].price[currency]}/mo
                    </motion.span>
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

              <motion.div
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="lg:col-span-6 min-w-0"
              >
                <HeroCosmicStage />
              </motion.div>
            </div>

            {/* Floating Pill-Shaped Quick Filter & SLA Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="mt-8 sm:mt-10 rounded-2xl md:rounded-full border border-white/15 bg-[#0B0D1E]/90 p-2.5 sm:px-3.5 sm:py-2.5 shadow-2xl backdrop-blur-xl flex flex-wrap items-center justify-between gap-2"
            >
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {FILTER_PILLS.map((pill) => {
                  const isActive = activeFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      data-cursor="magnetic"
                      aria-pressed={isActive}
                      onClick={() => handleFilterClick(pill.id)}
                      className={`relative z-10 inline-flex min-h-[40px] items-center rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                        isActive
                          ? "text-slate-950 font-semibold"
                          : "text-slate-200 hover:text-white"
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
                <a
                  href="#how-it-works"
                  onClick={(e) => scrollToSection(e, "how-it-works")}
                  data-cursor="magnetic"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-3.5 py-1 font-mono text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/30 transition-colors whitespace-nowrap"
                >
                  <BoltIcon className="w-3 h-3 text-emerald-300" />
                  48h Turnaround →
                </a>
              </div>
            </motion.div>
          </section>

          {/* 3. What We Ship (4-Card Services Grid + Interactive Proof Examples) */}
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
                  className="self-start sm:self-auto inline-flex min-h-[40px] items-center rounded-full border border-white/20 bg-[#121631] px-4 py-1.5 font-mono text-xs font-medium text-white hover:bg-white/10 transition-colors"
                >
                  Showing filtered track • Show all ×
                </button>
              )}
            </motion.div>

            {/* 4-Card Services Row */}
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
                  whileHover={{ y: -5, scale: 1.015 }}
                  onClick={() => openPreviewById(card.previewId)}
                  className="group min-w-0 rounded-3xl border border-white/15 bg-[#0B0D1E]/95 p-5 sm:p-6 text-left flex flex-col justify-between shadow-xl backdrop-blur-xl transition-all hover:border-white/30 hover:shadow-[0_26px_64px_-14px_rgba(139,92,246,0.42)]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <Service3DBadgeIcon accent={card.accent} />
                      <span className="shrink-0 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
                        {card.turnaroundTag}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-white mb-2 break-words">
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed mb-4 break-words">
                      {card.summary}
                    </p>

                    <ul className="space-y-1.5 text-xs text-slate-300 mb-6">
                      {card.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 min-w-0">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                          <span className="break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between font-mono text-xs text-amber-200">
                    <span>Inspect preview &amp; scope</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-transform group-hover:translate-x-1 group-hover:bg-white/15">
                      →
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Concrete Proof / Interactive Example Sprints */}
            <div className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="font-mono text-xs uppercase tracking-wider text-amber-200">
                  Example Sprint Scopes
                </p>
                <span className="font-mono text-[11px] text-slate-300">
                  Inspect UI/flow preview, deliverables &amp; turnaround
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {visibleProofExamples.map((example, idx) => (
                  <motion.div
                    key={example.id}
                    layout
                    data-cursor="explore"
                    data-cursor-text="Preview Scope →"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    whileHover={{ y: -4 }}
                    onClick={() => setPreviewExample(example)}
                    className="cursor-pointer min-w-0 rounded-2xl border border-white/15 bg-[#0B0D1E] p-5 sm:p-6 shadow-xl flex flex-col justify-between hover:border-cyan-400/45 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[11px] text-cyan-300 break-words">
                          {example.categoryLabel}
                        </span>
                        <span className="shrink-0 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
                          Shipped in {example.turnaround}
                        </span>
                      </div>

                      <h3 className="font-display text-base font-bold text-white mb-2.5 break-words">
                        {example.title}
                      </h3>

                      {/* Before -> After Bottleneck Metric Pill */}
                      <div className="rounded-xl border border-white/10 bg-[#121631] px-3 py-2 mb-3 font-mono text-[11px]">
                        <span className="text-rose-200">
                          {example.beforeMetric}
                        </span>{" "}
                        <span className="text-slate-400">→</span>{" "}
                        <span className="text-emerald-300 font-semibold">
                          {example.afterMetric}
                        </span>
                      </div>

                      <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed mb-2 break-words">
                        <span className="text-white font-semibold">
                          Bottleneck:{" "}
                        </span>
                        {example.problemSolved}
                      </p>
                      <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed break-words">
                        <span className="text-emerald-300 font-semibold">
                          Shipped:{" "}
                        </span>
                        {example.outputShipped}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-slate-400">
                        {example.stack.slice(0, 2).join(" • ")}
                      </span>

                      <button
                        type="button"
                        data-cursor="magnetic"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewExample(example);
                        }}
                        className="font-mono text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap"
                      >
                        {example.demoLabel} →
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Clear Scope, >48h Overflow & Exclusions Strip */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-amber-300/25 bg-[#0B0D1E]/95 px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                <span className="self-start sm:self-auto shrink-0 rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-amber-200">
                  &gt;48h &amp; Scope Rule
                </span>
                <span className="break-words">
                  If a task exceeds 48h or scope expands mid-sprint, we pause
                  and split it into 48h milestones or re-scope before building.
                </span>
              </div>

              <div className="rounded-2xl border border-rose-400/25 bg-[#0B0D1E]/95 px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                <span className="self-start sm:self-auto shrink-0 rounded-full border border-rose-400/40 bg-rose-500/20 px-3 py-0.5 font-mono text-[11px] font-semibold text-rose-200">
                  What&apos;s Not Included
                </span>
                <span className="break-words">
                  Multi-month custom ERP backends, native App Store publishing,
                  and live phone or video calls are excluded.
                </span>
              </div>
            </div>
          </section>

          {/* 4. Stats & Async Proof Strip (High-Contrast Solid Surface) */}
          <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border border-white/20 bg-[#0B0D1E] px-5 sm:px-6 py-7 sm:py-8 shadow-2xl grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
            >
              {statsMetrics.map((metric) => (
                <div key={metric.label} className="space-y-1.5 min-w-0">
                  <MetricDisplay metric={metric} />
                  <p className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-slate-200 break-words">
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

            {/* 3-Step Flow (High-Contrast 01, 02, 03 Badges) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
              {HOW_IT_WORKS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -5, scale: 1.015 }}
                  className="min-w-0 rounded-3xl border border-white/15 bg-[#0B0D1E] p-5 sm:p-6 shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl font-mono text-sm font-extrabold mb-4 ${item.badgeClass}`}
                    >
                      {item.step}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed break-words">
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
                className="min-w-0 rounded-3xl border border-rose-400/25 bg-[#0B0D1E] p-5 sm:p-7 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                  <h3 className="font-display text-lg font-bold text-white">
                    Traditional Agencies
                  </h3>
                  <span className="rounded-full border border-rose-400/35 bg-rose-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-rose-200">
                    Slow &amp; Call-Heavy
                  </span>
                </div>
                <ul className="space-y-4">
                  {comparisonRows.map((row) => (
                    <li key={row.dimension} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-500/20 text-rose-300">
                        <XIcon className="w-3.5 h-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {row.dimension}
                        </p>
                        <p className="text-sm text-slate-200 mt-0.5 break-words">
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
                className="min-w-0 rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-200/55 via-violet-400/60 to-cyan-400/60 shadow-[0_24px_60px_-14px_rgba(139,92,246,0.35)]"
              >
                <div className="h-full rounded-[22px] bg-[#0B0D1E] p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/15">
                    <h3 className="font-display text-lg font-bold text-white">
                      ShipChat Studio
                    </h3>
                    <span className="rounded-full border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
                      48h Async Cadence
                    </span>
                  </div>
                  <ul className="space-y-4">
                    {comparisonRows.map((row) => (
                      <li key={row.dimension} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/25 text-emerald-300">
                          <CheckIcon className="w-3.5 h-3.5" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                            {row.dimension}
                          </p>
                          <p className="text-sm text-white mt-0.5 break-words">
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

          {/* 6. Pricing Cards (Dynamic Currency Heading & Subtext) */}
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
                  Transparent {currency} Pricing
                </p>
                <motion.div
                  key={`pricing-header-${currency}`}
                  initial={{ opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                    {currency === "INR"
                      ? "Fixed upfront pricing in INR (₹)"
                      : "Fixed upfront pricing in USD ($)"}
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-300">
                    {currency === "INR"
                      ? "100% upfront per sprint or monthly pass via UPI, NEFT, or Razorpay."
                      : "100% upfront via Stripe, Wise, or international invoice."}
                  </p>
                </motion.div>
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
                        ? "relative min-w-0 rounded-3xl p-[2px] bg-gradient-to-br from-amber-200 via-cyan-300 to-emerald-300 shadow-[0_28px_80px_-14px_rgba(251,191,36,0.22),0_20px_60px_-16px_rgba(34,211,238,0.28)]"
                        : "relative min-w-0 overflow-hidden rounded-3xl border border-white/15 hover:border-cyan-400/40 bg-[#0B0D1E] shadow-2xl transition-all"
                    }
                  >
                    {/* Tiered Top Highlight & Subtle Ambient Glow */}
                    {!isHighlighted ? (
                      <>
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-40 w-64 rounded-full bg-cyan-400/12 blur-[65px]"
                        />
                      </>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-2 -z-10 rounded-[32px] bg-gradient-to-br from-amber-300/15 via-cyan-400/10 to-emerald-300/15 blur-2xl"
                      />
                    )}
                    <div
                      className={`relative h-full rounded-[22px] p-5 sm:p-8 flex flex-col justify-between ${
                        isHighlighted ? "bg-[#0B0D1E]" : ""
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
                          <motion.span
                            key={`${plan.id}-${currency}`}
                            initial={{ opacity: 0.35, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.18 }}
                            className={`font-display text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums ${
                              isHighlighted
                                ? "bg-gradient-to-r from-amber-200 via-white to-cyan-200 bg-clip-text text-transparent"
                                : "text-white"
                            }`}
                          >
                            {plan.price[currency]}
                          </motion.span>
                          <span className="font-mono text-sm text-slate-300">
                            {plan.cadence[currency]}
                          </span>
                        </div>

                        <p className="text-sm text-slate-200 leading-relaxed pb-6 mb-6 border-b border-white/15 break-words">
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
                                    ? "bg-emerald-400/25 text-emerald-300"
                                    : "bg-cyan-400/25 text-cyan-300"
                                }`}
                              >
                                <CheckIcon className="w-3.5 h-3.5" />
                              </span>
                              <span className="break-words">{feature}</span>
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
                            ? "bg-gradient-to-r from-amber-200 via-cyan-200 to-emerald-200 text-slate-950 shadow-[0_14px_34px_-8px_rgba(34,211,238,0.45)]"
                            : "bg-white/10 hover:bg-white/15 border border-white/20 text-white"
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
          <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 pb-4">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[26px] sm:rounded-[30px] p-[1.5px] bg-gradient-to-r from-violet-400/60 via-amber-200/50 to-cyan-400/60 shadow-[0_28px_80px_-16px_rgba(139,92,246,0.45)]"
            >
              <div className="relative overflow-hidden rounded-[25px] sm:rounded-[29px] bg-[#0B0D1E] px-5 py-10 sm:px-14 sm:py-16 text-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 left-1/4 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-violet-500/20 opacity-45 blur-[90px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 right-1/4 h-56 w-56 sm:h-72 sm:w-72 rounded-full bg-amber-300/15 opacity-45 blur-[90px]"
                />

                <div className="relative mx-auto max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-3.5 py-1 font-mono text-xs font-semibold text-emerald-200 mb-5">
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

                    <motion.a
                      href={directWhatsAppUrl}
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

          {/* 8. FAQ Accordion */}
          <section
            id="faq"
            className="scroll-mt-24 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16"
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
        <footer
          id="site-footer"
          className="relative z-10 border-t border-white/10 bg-[#0A0718]/90 backdrop-blur-xl"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs sm:text-sm text-slate-300">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-2 font-display text-base font-bold text-white">
                <ShipChatLogo className="w-6 h-6" />
                ShipChat
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Zero-meeting productized web &amp; automation studio.
              </p>
              <p className="text-xs text-slate-400">
                © {new Date().getFullYear()} ShipChat Studio.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Navigate
              </p>
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scrollToSection(e, link.id)}
                      data-cursor="magnetic"
                      className="inline-flex min-h-[36px] items-center text-slate-200 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Global Hours
              </p>
              <p className="font-mono text-xs text-slate-200 leading-relaxed">
                Operating globally from IST — async across US, EU &amp; India
                timezones.
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Direct Async Contact
              </p>
              {/* Configured in src/data/shipchat.ts (format: 91XXXXXXXXXX & email) */}
              <div className="flex flex-col items-start gap-2.5 font-semibold">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="magnetic"
                  className="inline-flex py-1 items-center text-cyan-300 hover:text-cyan-200 transition-colors"
                >
                  WhatsApp Brief Template →
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  data-cursor="magnetic"
                  className="inline-flex py-1 items-center text-amber-200 hover:text-amber-100 transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </footer>

        {/* Interactive Scope & Demo Preview Modal */}
        <ProofPreviewModal
          example={previewExample}
          currency={currency}
          onClose={() => setPreviewExample(null)}
          onUseInBrief={(example) =>
            openModal({
              plan: example.planId,
              taskType: example.filterKey,
              brief: `${example.title} (${example.beforeMetric} → ${example.afterMetric})`,
            })
          }
        />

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
