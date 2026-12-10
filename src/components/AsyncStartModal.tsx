"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CONTACT_EMAIL,
  Currency,
  DELIVERABLE_TABS,
  PlanId,
  PRICING_PLANS,
  TaskCategoryId,
  WHATSAPP_BASE_URL,
} from "@/data/shipchat";
import { ArrowRightIcon, CheckIcon, CloseIcon } from "./Icons";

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
    DELIVERABLE_TABS.find((t) => t.id === taskType) ?? DELIVERABLE_TABS[0];

  const buildFormattedBrief = () => {
    const planText = `${selectedPlanObj.name} (${selectedPlanObj.price[currency]} ${selectedPlanObj.cadence[currency]})`;
    return [
      "Hi ShipChat! Dropping an async brief (zero calls needed):",
      "",
      `• Name: ${name.trim()}`,
      `• Contact: ${contact.trim()}`,
      `• Plan: ${planText}`,
      `• Task Type: ${selectedCategoryObj.tabLabel}`,
      `• Brief: ${brief.trim()}`,
    ].join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !brief.trim()) {
      setError("Please fill in your name, Email/WhatsApp, and a short brief.");
      return;
    }

    setError(null);
    const message = buildFormattedBrief();
    // Uses WHATSAPP_BASE_URL from src/data/shipchat.ts (format: 91XXXXXXXXXX)
    const waUrl = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
    setSubmittedUrl(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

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
    `[ShipChat Brief] ${selectedCategoryObj.tabLabel} — ${name.trim() || "New Project"}`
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-md"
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
            className="relative w-full max-w-lg rounded-3xl p-[2px] bg-gradient-to-br from-cyan-400 via-violet-500 to-pink-500 shadow-[0_32px_90px_-12px_rgba(139,92,246,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-[22px] bg-white p-6 sm:p-7 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 mb-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Zero Calls • 48-Hr Turnaround
                  </div>
                  <h2
                    id="async-modal-title"
                    className="font-display text-xl font-bold text-[#0F1021]"
                  >
                    Drop Your Brief in Chat
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Takes 60 seconds. Generates a pre-filled WhatsApp brief—no
                    Zoom link required.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="intake-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="intake-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav / Alex"
                      className="w-full rounded-xl border border-slate-200 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="intake-contact"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email or WhatsApp
                    </label>
                    <input
                      id="intake-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98... or you@company.com"
                      className="w-full rounded-xl border border-slate-200 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="intake-task-type"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Task Type
                    </label>
                    <select
                      id="intake-task-type"
                      value={taskType}
                      onChange={(e) =>
                        setTaskType(e.target.value as TaskCategoryId)
                      }
                      className="w-full rounded-xl border border-slate-200 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20"
                    >
                      {DELIVERABLE_TABS.map((tab) => (
                        <option key={tab.id} value={tab.id}>
                          {tab.tabLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="intake-plan"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Sprint / Pass ({currency})
                    </label>
                    <select
                      id="intake-plan"
                      value={plan}
                      onChange={(e) => setPlan(e.target.value as PlanId)}
                      className="w-full rounded-xl border border-slate-200 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-slate-900 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20"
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
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Brief Description (links, Figma, Loom, or rough bullets)
                  </label>
                  <textarea
                    id="intake-brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="e.g. Need a vibrant Next.js landing page for our SaaS waitlist with Razorpay checkout and mobile polish..."
                    className="w-full rounded-xl border border-slate-200 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 resize-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
                  >
                    {error}
                  </p>
                )}

                {submittedUrl && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                      <CheckIcon className="w-4 h-4 shrink-0 text-emerald-600" />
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
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                      >
                        Open WhatsApp Chat
                        <ArrowRightIcon className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        {copied ? "Copied!" : "Copy Brief"}
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <motion.button
                    type="submit"
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="relative overflow-hidden flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-violet-600 to-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(139,92,246,0.55)] hover:brightness-110 transition-all"
                  >
                    <span>Send Brief on WhatsApp</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </motion.button>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-[#FAF8FF] px-4 py-3 text-xs font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors"
                  >
                    Email Instead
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
