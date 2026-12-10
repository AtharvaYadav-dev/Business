"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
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
  const [brief, setBrief] = useState(initialBrief);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTaskType(initialTaskType);
      setPlan(initialPlan);
      setBrief(initialBrief);
      setError(null);
      setSubmittedUrl(null);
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

  const selectedPlanObj =
    PRICING_PLANS.find((p) => p.id === plan) ?? PRICING_PLANS[0];
  const selectedCategoryObj =
    TASK_OPTIONS.find((t) => t.id === taskType) ?? TASK_OPTIONS[0];

  const buildFormattedBrief = () => {
    const planText = `${selectedPlanObj.name} (${selectedPlanObj.price[currency]} ${selectedPlanObj.cadence[currency]})`;
    return [
      "Hi Atharva (ShipChat)! Dropping an async brief (zero calls needed):",
      "",
      `• Plan & Currency: ${planText} [${currency}]`,
      `• Target Task / Goal: ${selectedCategoryObj.label}`,
      `• Link / Loom / Brief Notes: ${brief.trim() || "[Paste Figma, Notion, doc, or pre-recorded Loom link]"}`,
      "• Target Timeline: 48h sprint",
      ...(name.trim() ? [`• Name: ${name.trim()}`] : []),
      ...(contact.trim() ? [`• Reply Contact: ${contact.trim()}`] : []),
    ].join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !brief.trim()) {
      setError("Please fill in your name, Email/WhatsApp, and a short brief.");
      return;
    }

    setError(null);
    const waUrl = buildWhatsAppBriefUrl({
      currency,
      plan,
      taskLabel: selectedCategoryObj.label,
      brief,
      name,
      contact,
    });
    setSubmittedUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const quickWhatsAppUrl = buildWhatsAppBriefUrl({
    currency,
    plan,
    taskLabel: selectedCategoryObj.label,
    brief,
    name,
    contact,
  });

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedBrief());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[ShipChat Brief] ${selectedCategoryObj.label} (${currency}) — ${name.trim() || "New 48h Sprint"}`
  )}&body=${encodeURIComponent(buildFormattedBrief())}`;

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
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-200 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Direct with Atharva • 0 Calls • 48h SLA
                  </div>
                  <h2
                    id="async-modal-title"
                    className="font-display text-xl font-bold text-white"
                  >
                    Drop Your Brief in Chat
                  </h2>
                  <p className="text-sm text-slate-300 mt-1">
                    Opens a pre-filled WhatsApp brief ({currency})—no Zoom calls
                    ever.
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

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="intake-name"
                      className="block text-xs font-semibold text-slate-200 mb-1.5"
                    >
                      Your Name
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
                      Email or WhatsApp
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="intake-task-type"
                      className="block text-xs font-semibold text-slate-200 mb-1.5"
                    >
                      Service Track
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
                      Plan ({currency})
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
                    htmlFor="intake-brief"
                    className="block text-xs font-semibold text-slate-200 mb-1.5"
                  >
                    Brief, Figma, or Pre-recorded Loom Link
                  </label>
                  <textarea
                    id="intake-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="e.g. Need a Next.js landing page for our SaaS waitlist + pre-recorded Loom link: https://..."
                    className="w-full rounded-xl border border-white/15 bg-[#121631] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-slate-400 focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/25 resize-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-400/35 bg-rose-500/15 px-3 py-2 text-xs text-rose-200"
                  >
                    {error}
                  </p>
                )}

                {submittedUrl && (
                  <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-emerald-200">
                      <CheckIcon className="w-4 h-4 shrink-0 text-emerald-300" />
                      <span>
                        Pre-filled WhatsApp chat opened! Reopen or copy your
                        brief below.
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="magnetic"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-300 transition-colors"
                      >
                        Open WhatsApp Chat
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        data-cursor="magnetic"
                        onClick={handleCopyBrief}
                        className="rounded-xl border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                      >
                        {copied ? "Copied!" : "Copy Brief"}
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <button
                    type="submit"
                    data-cursor="magnetic"
                    className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_30px_-6px_rgba(167,139,250,0.55)] hover:brightness-105 transition-all"
                  >
                    <span>Send Brief on WhatsApp</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                  <a
                    href={mailtoHref}
                    data-cursor="magnetic"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/20 bg-white/5 px-4 py-3 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors"
                  >
                    Email Instead
                  </a>
                </div>

                <div className="pt-1 text-center">
                  <a
                    href={quickWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="magnetic"
                    className="font-mono text-[11px] text-cyan-300 hover:text-cyan-200 underline underline-offset-4"
                  >
                    In a rush? Skip form &amp; open pre-filled WhatsApp template →
                  </a>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
