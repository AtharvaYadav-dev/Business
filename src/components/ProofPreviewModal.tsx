"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShippedProofExample } from "@/data/shipchat";
import { ArrowRightIcon, BoltIcon, CheckIcon, CloseIcon } from "./Icons";

interface ProofPreviewModalProps {
  example: ShippedProofExample | null;
  onClose: () => void;
  onUseScope: (example: ShippedProofExample) => void;
}

export function ProofPreviewModal({
  example,
  onClose,
  onUseScope,
}: ProofPreviewModalProps) {
  useEffect(() => {
    if (!example) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [example, onClose]);

  return (
    <AnimatePresence>
      {example && (
        <motion.div
          key="proof-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#070514]/80 backdrop-blur-md"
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
            className="relative w-[95vw] sm:w-full max-w-xl rounded-3xl p-[1.5px] bg-gradient-to-br from-cyan-400/60 via-violet-400/60 to-amber-200/60 shadow-[0_32px_90px_-14px_rgba(139,92,246,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-[22px] bg-[#0B0D1E] p-5 sm:p-7 max-h-[90vh] overflow-y-auto">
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
                    className="font-display text-xl sm:text-2xl font-bold text-white"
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

              <div className="space-y-4">
                <div className="rounded-2xl border border-white/15 bg-[#121631] p-4 space-y-2.5 text-sm">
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

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                    Included Deliverables
                  </p>
                  <ul className="space-y-2">
                    {example.scopeHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-100"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                          <CheckIcon className="w-3.5 h-3.5" />
                        </span>
                        <span className="break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {example.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <button
                    type="button"
                    data-cursor="magnetic"
                    onClick={() => onUseScope(example)}
                    className="flex-1 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_12px_30px_-6px_rgba(167,139,250,0.55)] hover:brightness-105 transition-all"
                  >
                    <span>Start Similar Sprint in Chat</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>

                  {example.demoUrl !== "#" && (
                    <a
                      href={example.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="magnetic"
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-5 py-3 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                    >
                      <span>Open Live Demo</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
