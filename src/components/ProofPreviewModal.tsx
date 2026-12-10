"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buildWhatsAppBriefUrl,
  Currency,
  ShippedProofExample,
} from "@/data/shipchat";
import { ArrowRightIcon, BoltIcon, CheckIcon, CloseIcon } from "./Icons";

type PreviewTabId = "clock" | "preview" | "deliverables";

interface ProofPreviewModalProps {
  example: ShippedProofExample | null;
  currency: Currency;
  onClose: () => void;
  onUseInBrief: (example: ShippedProofExample) => void;
}

export function ProofPreviewModal({
  example,
  currency,
  onClose,
  onUseInBrief,
}: ProofPreviewModalProps) {
  const [activeTab, setActiveTab] = useState<PreviewTabId>("clock");
  const [activeFlowStep, setActiveFlowStep] = useState(0);

  useEffect(() => {
    if (example) {
      setActiveTab("clock");
      setActiveFlowStep(0);
    }
  }, [example]);

  useEffect(() => {
    if (!example) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [example, onClose]);

  const tabs: { id: PreviewTabId; label: string }[] = [
    { id: "clock", label: "48h Clock & Scope" },
    { id: "preview", label: "Visual / Flow Preview" },
    { id: "deliverables", label: "Deliverables & Stack" },
  ];

  const directWhatsAppHref = example
    ? buildWhatsAppBriefUrl({
        currency,
        plan: example.planId,
        taskLabel: example.title,
        brief: `Looking for "${example.title}" (${example.outputShipped})`,
      })
    : "#";

  return (
    <AnimatePresence>
      {example && (
        <motion.div
          key="proof-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-[#070514]/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="proof-modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="relative w-[95vw] sm:w-full max-w-2xl rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-200/55 via-violet-400/60 to-cyan-400/60 shadow-[0_32px_90px_-14px_rgba(139,92,246,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-[22px] bg-[#0B0D1E] p-5 sm:p-7 max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
                      <BoltIcon className="w-3 h-3 text-emerald-300" />
                      48h Clock &amp; Scope Preview • {example.turnaround}
                    </span>
                    <span className="font-mono text-[11px] text-cyan-300">
                      {example.categoryLabel}
                    </span>
                  </div>
                  <h2
                    id="proof-modal-title"
                    className="font-display text-xl sm:text-2xl font-bold text-white break-words"
                  >
                    {example.title}
                  </h2>
                </div>

                <button
                  type="button"
                  data-cursor="magnetic"
                  onClick={onClose}
                  aria-label="Close 48h clock and scope preview"
                  className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Interactive Modal Tabs */}
              <div
                role="tablist"
                aria-label="48h clock and scope preview sections"
                className="flex flex-wrap gap-1.5 rounded-2xl border border-white/15 bg-[#121631] p-1.5 mb-5"
              >
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative z-10 flex-1 min-w-[140px] rounded-xl px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                        isActive
                          ? "text-slate-950"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="proof-modal-tab-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200"
                        />
                      )}
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <AnimatePresence mode="wait">
                {activeTab === "clock" && (
                  <motion.div
                    key="tab-clock"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4 mb-6"
                  >
                    {/* Day 1 (0-24h) & Day 2 (24-48h) Clock Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-cyan-500/15 via-[#121631] to-[#0B0D1E] p-4">
                        <span className="inline-block rounded-full border border-cyan-400/40 bg-cyan-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-200 mb-2">
                          Day 1 (0–24h)
                        </span>
                        <h3 className="font-display text-sm font-bold text-white mb-1.5">
                          Brief Lock + First Build Milestone
                        </h3>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          Confirm requirements in chat with zero calls, then
                          ship core layout, logic, or workflow in motion.
                        </p>
                      </div>

                      <div className="rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/15 via-[#121631] to-[#0B0D1E] p-4">
                        <span className="inline-block rounded-full border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-200 mb-2">
                          Day 2 (24–48h)
                        </span>
                        <h3 className="font-display text-sm font-bold text-white mb-1.5">
                          Staging URL + Async Loom + Revisions
                        </h3>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          Deliver live staging/preview link, pre-recorded async
                          Loom walkthrough, and fast async revisions in scope.
                        </p>
                      </div>
                    </div>

                    {/* Detailed Sprint Timeline */}
                    <div className="space-y-2">
                      {example.timelineBreakdown.map((step) => (
                        <div
                          key={step.hour}
                          className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#121631] p-3"
                        >
                          <span className="shrink-0 rounded-lg border border-amber-300/40 bg-amber-400/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-200">
                            {step.hour}
                          </span>
                          <div className="min-w-0">
                            <p className="font-display text-xs sm:text-sm font-bold text-white">
                              {step.milestone}
                            </p>
                            <p className="text-xs text-slate-300 mt-0.5 break-words">
                              {step.detail}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Scope Boundaries */}
                    <div className="rounded-xl border border-amber-300/30 bg-amber-400/10 p-3.5 text-xs text-amber-100 space-y-1">
                      <span className="font-mono font-bold uppercase tracking-wider text-amber-200 block">
                        Scope Boundaries (&gt;48h &amp; Mid-Sprint Rules)
                      </span>
                      <p className="break-words leading-relaxed">
                        {example.scopeBoundary} Tasks exceeding 48h split cleanly
                        into 48h milestones; scope changes are locked or
                        re-scoped before building.
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === "preview" && (
                  <motion.div
                    key="tab-preview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4 mb-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-xl border border-rose-400/25 bg-rose-500/10 p-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-rose-200 block mb-1">
                          Before (Bottleneck)
                        </span>
                        <p className="text-sm font-semibold text-white">
                          {example.beforeMetric}
                        </p>
                      </div>
                      <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-200 block mb-1">
                          After (Shipped in {example.turnaround})
                        </span>
                        <p className="text-sm font-semibold text-white">
                          {example.afterMetric}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-[#121631] via-[#151238] to-[#0B0D1E] p-4 sm:p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-emerald-300">
                          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                          {example.previewMock.badge}
                        </span>
                        <span className="font-mono text-[11px] text-slate-300">
                          Interactive Flow Stage
                        </span>
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-bold text-white">
                        {example.previewMock.headline}
                      </h3>

                      <div className="grid grid-cols-3 gap-2.5">
                        {example.previewMock.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl border border-white/10 bg-[#0B0D1E]/90 p-3 text-center"
                          >
                            <p className="font-display text-base sm:text-lg font-extrabold text-cyan-300">
                              {m.value}
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {example.previewMock.flowSteps.map((step, idx) => {
                          const selected = activeFlowStep === idx;
                          return (
                            <button
                              key={step}
                              type="button"
                              onClick={() => setActiveFlowStep(idx)}
                              className={`rounded-xl border px-3 py-2.5 text-left font-mono text-xs transition-all ${
                                selected
                                  ? "border-amber-200/60 bg-violet-500/25 text-white shadow-[0_0_20px_rgba(167,139,250,0.3)]"
                                  : "border-white/10 bg-[#0B0D1E]/70 text-slate-300 hover:border-white/25"
                              }`}
                            >
                              <span className="block text-[10px] text-amber-200 mb-0.5">
                                Step 0{idx + 1}
                              </span>
                              <span className="font-semibold">{step}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "deliverables" && (
                  <motion.div
                    key="tab-deliverables"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-4 mb-6"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                        Exact Deliverables ({example.turnaround})
                      </p>
                      <ul className="space-y-2.5">
                        {example.scopeHighlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#121631] p-3.5 text-sm text-slate-100"
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                              <CheckIcon className="w-3.5 h-3.5" />
                            </span>
                            <span className="break-words">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-rose-400/25 bg-rose-500/10 p-3.5 text-xs text-rose-100">
                      <span className="font-mono font-bold uppercase tracking-wider text-rose-200 block mb-1">
                        Scope Boundary
                      </span>
                      <span className="break-words">{example.scopeBoundary}</span>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                        Architecture &amp; Stack
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        {example.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-medium text-cyan-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <button
                  type="button"
                  data-cursor="magnetic"
                  onClick={() => onUseInBrief(example)}
                  className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_30px_-6px_rgba(167,139,250,0.55)] hover:brightness-105 transition-all"
                >
                  <span>Use This in 4-Line Brief →</span>
                </button>

                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="magnetic"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-3 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 transition-colors"
                >
                  <span>Open WhatsApp</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
