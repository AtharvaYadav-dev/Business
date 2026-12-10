"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buildWhatsAppBriefUrl,
  Currency,
  ShippedProofExample,
} from "@/data/shipchat";
import { ArrowRightIcon, BoltIcon, CheckIcon, CloseIcon } from "./Icons";

type PreviewTabId = "preview" | "deliverables" | "timeline";

interface ProofPreviewModalProps {
  example: ShippedProofExample | null;
  currency: Currency;
  onClose: () => void;
  onOpenCustomModal: (example: ShippedProofExample) => void;
}

export function ProofPreviewModal({
  example,
  currency,
  onClose,
  onOpenCustomModal,
}: ProofPreviewModalProps) {
  const [activeTab, setActiveTab] = useState<PreviewTabId>("preview");
  const [activeFlowStep, setActiveFlowStep] = useState(0);

  useEffect(() => {
    if (example) {
      setActiveTab("preview");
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
    { id: "preview", label: "Visual / Flow Preview" },
    { id: "deliverables", label: "Deliverables & Scope" },
    { id: "timeline", label: "Turnaround Breakdown" },
  ];

  const directWhatsAppHref = example
    ? buildWhatsAppBriefUrl({
        currency,
        plan: "sprint",
        taskLabel: example.title,
        brief: `Looking for a sprint similar to "${example.title}" (${example.outputShipped})`,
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
            className="relative w-[95vw] sm:w-full max-w-2xl rounded-3xl p-[1.5px] bg-gradient-to-br from-cyan-400/60 via-violet-400/60 to-amber-200/60 shadow-[0_32px_90px_-14px_rgba(139,92,246,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-[22px] bg-[#0B0D1E] p-5 sm:p-7 max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
                      <BoltIcon className="w-3 h-3 text-emerald-300" />
                      Example Sprint • {example.turnaround}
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
                  aria-label="Close scope preview"
                  className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Interactive Modal Tabs */}
              <div
                role="tablist"
                aria-label="Sprint preview sections"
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
                {activeTab === "preview" && (
                  <motion.div
                    key="tab-preview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 mb-6"
                  >
                    <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-[#121631] via-[#151238] to-[#0B0D1E] p-4 sm:p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-emerald-300">
                          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                          {example.previewMock.badge}
                        </span>
                        <span className="font-mono text-[11px] text-slate-300">
                          Sample Loom &amp; Staging Walkthrough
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

                      {/* Interactive Flow Nodes */}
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

                      {/* Sample Staging / Loom Walkthrough Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0B0D1E]/85 px-3.5 py-2.5 text-xs">
                        <span className="font-mono text-slate-300">
                          Walkthrough:{" "}
                          <span className="text-white">
                            Pre-recorded Loom + Vercel staging preview
                          </span>
                        </span>
                        {example.walkthroughUrl !== "#" ? (
                          <a
                            href={example.walkthroughUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono font-semibold text-cyan-300 hover:text-cyan-200"
                          >
                            Watch Sample →
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setActiveTab("timeline")}
                            className="font-mono font-semibold text-amber-200 hover:text-amber-100"
                          >
                            View 48h Log →
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/15 bg-[#121631] p-4 space-y-2 text-xs sm:text-sm">
                      <p className="text-slate-200 leading-relaxed break-words">
                        <span className="text-amber-200 font-semibold">
                          Problem Solved:{" "}
                        </span>
                        {example.problemSolved}
                      </p>
                      <p className="text-slate-200 leading-relaxed break-words">
                        <span className="text-emerald-300 font-semibold">
                          Output Shipped:{" "}
                        </span>
                        {example.outputShipped}
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === "deliverables" && (
                  <motion.div
                    key="tab-deliverables"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 mb-6"
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                        Exact Sprint Deliverables ({example.turnaround})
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
                        Tech Stack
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

                {activeTab === "timeline" && (
                  <motion.div
                    key="tab-timeline"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2.5 mb-6"
                  >
                    {example.timelineBreakdown.map((step) => (
                      <div
                        key={step.hour}
                        className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#121631] p-3.5"
                      >
                        <span className="shrink-0 rounded-lg border border-amber-300/40 bg-amber-400/15 px-2.5 py-1 font-mono text-xs font-bold text-amber-200">
                          {step.hour}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-white">
                            {step.milestone}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-300 mt-0.5 break-words">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="magnetic"
                  className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_30px_-6px_rgba(167,139,250,0.55)] hover:brightness-105 transition-all"
                >
                  <span>Start This Sprint via Chat →</span>
                </a>

                <button
                  type="button"
                  data-cursor="magnetic"
                  onClick={() => onOpenCustomModal(example)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors"
                >
                  <span>Customize Brief</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
