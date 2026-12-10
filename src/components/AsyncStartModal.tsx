"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buildFourLineBrief,
  buildWhatsAppBriefUrl,
  CONTACT_EMAIL,
  Currency,
  PlanId,
  PRICING_PLANS,
  TaskCategoryId,
} from "@/data/shipchat";
import { ArrowRightIcon, CheckIcon, CloseIcon } from "./Icons";

const TASK_OPTIONS: { id: TaskCategoryId; label: string }[] = [
  { id: "web", label: "Web & Landing Pages" },
  { id: "ui", label: "UI & Frontend Sprints" },
  { id: "automation", label: "AI & Workflow Bots" },
];

interface AsyncStartModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: Currency;
  initialPlan?: PlanId;
  initialTaskType?: TaskCategoryId;
  initialBrief?: string;
}

export function AsyncStartModal({
  isOpen,
  onClose,
  currency,
  initialPlan = "sprint",
  initialTaskType = "web",
  initialBrief = "",
}: AsyncStartModalProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [taskType, setTaskType] = useState<TaskCategoryId>(initialTaskType);
  const [plan, setPlan] = useState<PlanId>(initialPlan);
  const [reference, setReference] = useState(initialBrief);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTaskType(initialTaskType);
      setPlan(initialPlan);
      setReference(initialBrief);
      setCopied(false);
    }
  }, [isOpen, initialPlan, initialTaskType, initialBrief]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const selectedCategoryObj =
    TASK_OPTIONS.find((t) => t.id === taskType) ?? TASK_OPTIONS[0];

  const fourLineBrief = buildFourLineBrief({
    currency,
    plan,
    taskLabel: selectedCategoryObj.label,
    reference,
    name,
    contact,
  });

  const whatsappUrl = buildWhatsAppBriefUrl({
    currency,
    plan,
    taskLabel: selectedCategoryObj.label,
    brief: reference,
    name,
    contact,
  });

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[ShipChat Brief] ${selectedCategoryObj.label} (${currency})`
  )}&body=${encodeURIComponent(fourLineBrief)}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(fourLineBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="async-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-[#070514]/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="async-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="async-modal-card"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="relative w-[95vw] sm:w-full max-w-lg rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-200/60 via-violet-400/60 to-cyan-400/60 shadow-[0_32px_90px_-14px_rgba(139,92,246,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-[22px] bg-[#0B0D1E] p-5 sm:p-7 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-200 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Direct with Atharva • 0 Calls • 48h SLA
                  </div>
                  <h2
                    id="async-modal-title"
                    className="font-display text-xl font-bold text-white"
                  >
                    4-Line Async Brief
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Customize below or hit{" "}
                    <span className="text-white font-semibold">
                      Open WhatsApp
                    </span>{" "}
                    /{" "}
                    <span className="text-white font-semibold">Copy Brief</span>{" "}
                    right away.
                  </p>
                </div>
                <button
                  type="button"
                  data-cursor="magnetic"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="intake-task-type"
                      className="block text-xs font-semibold text-slate-200 mb-1.5"
                    >
                      1. Goal / Sprint Track
                    </label>
                    <select
                      id="intake-task-type"
                      value={taskType}
                      onChange={(e) =>
                        setTaskType(e.target.value as TaskCategoryId)
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#121631] px-3.5 py-2.5 text-base sm:text-sm text-white focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    >
                      {TASK_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="intake-plan"
                      className="block text-xs font-semibold text-slate-200 mb-1.5"
                    >
                      2. Budget / Currency ({currency})
                    </label>
                    <select
                      id="intake-plan"
                      value={plan}
                      onChange={(e) => setPlan(e.target.value as PlanId)}
                      className="w-full rounded-xl border border-white/15 bg-[#121631] px-3.5 py-2.5 text-base sm:text-sm text-white focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    >
                      {PRICING_PLANS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — {p.price[currency]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="intake-reference"
                    className="block text-xs font-semibold text-slate-200 mb-1.5"
                  >
                    3. Reference (Figma, Loom, URL, or quick notes)
                  </label>
                  <textarea
                    id="intake-reference"
                    rows={3}
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    placeholder="e.g. Figma link + need Next.js landing page with WhatsApp capture..."
                    className="w-full rounded-xl border border-white/15 bg-[#121631] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="intake-name"
                      className="block text-xs font-semibold text-slate-200 mb-1.5"
                    >
                      Your Name (optional)
                    </label>
                    <input
                      id="intake-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav / Alex"
                      className="w-full rounded-xl border border-white/15 bg-[#121631] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="intake-contact"
                      className="block text-xs font-semibold text-slate-200 mb-1.5"
                    >
                      Reply Email / WhatsApp (optional)
                    </label>
                    <input
                      id="intake-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98... or you@company.com"
                      className="w-full rounded-xl border border-white/15 bg-[#121631] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/25"
                    />
                  </div>
                </div>

                {/* Live 4-Line Brief Preview Box */}
                <div className="rounded-2xl border border-cyan-400/30 bg-[#121631] p-3.5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300 font-semibold">
                      Ready-to-Send 4-Line Brief
                    </span>
                    <button
                      type="button"
                      data-cursor="magnetic"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-white hover:bg-white/15 transition-colors"
                    >
                      {copied && (
                        <CheckIcon className="w-3 h-3 text-emerald-300" />
                      )}
                      <span>{copied ? "Copied!" : "Copy Brief"}</span>
                    </button>
                  </div>
                  <pre className="font-mono text-[11px] sm:text-xs text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
                    {fourLineBrief}
                  </pre>
                </div>

                {/* One-Click Primary Actions */}
                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="magnetic"
                    className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_30px_-6px_rgba(167,139,250,0.55)] hover:brightness-105 transition-all"
                  >
                    <span>Open WhatsApp</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </a>

                  <button
                    type="button"
                    data-cursor="magnetic"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-3 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25 transition-colors"
                  >
                    {copied ? "Copied Brief ✓" : "Copy Brief"}
                  </button>

                  <a
                    href={mailtoHref}
                    data-cursor="magnetic"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-4 py-3 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors"
                  >
                    Email
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
