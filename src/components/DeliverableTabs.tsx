"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DELIVERABLE_TABS, TaskCategoryId } from "@/data/shipchat";
import { ArrowRightIcon, BoltIcon } from "./Icons";

interface DeliverableTabsProps {
  onSelectTaskScope: (category: TaskCategoryId, prefillBrief: string) => void;
}

export function DeliverableTabs({ onSelectTaskScope }: DeliverableTabsProps) {
  const [activeTabId, setActiveTabId] = useState<TaskCategoryId>("web");

  const activeTab =
    DELIVERABLE_TABS.find((tab) => tab.id === activeTabId) ?? DELIVERABLE_TABS[0];

  return (
    <div className="space-y-6">
      {/* Animated Tab Controls */}
      <div
        role="tablist"
        aria-label="What ShipChat delivers in 48 hours"
        className="flex flex-wrap gap-2 rounded-2xl border border-violet-200/80 bg-white/85 p-1.5 shadow-[0_14px_34px_-10px_rgba(139,92,246,0.16)] backdrop-blur-md"
      >
        {DELIVERABLE_TABS.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <motion.button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              whileHover={!isActive ? { y: -2 } : undefined}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTabId(tab.id)}
              className={`relative z-10 flex-1 min-w-[190px] rounded-xl px-4 py-3 text-sm font-semibold transition-colors duration-150 ${
                isActive ? "text-white" : "text-slate-600 hover:text-slate-950"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="deliverable-active-tab"
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className={`absolute inset-0 -z-10 rounded-xl ${tab.theme.tabActiveClass}`}
                />
              )}
              {tab.tabLabel}
            </motion.button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab.id}
          role="tabpanel"
          id={`panel-${activeTab.id}`}
          aria-labelledby={`tab-${activeTab.id}`}
          initial={{ opacity: 0, y: 14, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.99 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-6 sm:p-8 shadow-[0_24px_60px_-15px_rgba(15,16,33,0.1)] backdrop-blur-xl"
        >
          {/* Ambient Category Glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-gradient-to-br ${activeTab.theme.panelGradient} blur-3xl`}
          />

          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-slate-200/80">
            <div>
              <p
                className={`font-mono text-xs font-bold uppercase tracking-wider mb-2 ${activeTab.theme.accentText}`}
              >
                48-Hour Deliverable Scope
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F1021]">
                {activeTab.headline}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
                {activeTab.summary}
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              onClick={() =>
                onSelectTaskScope(
                  activeTab.id,
                  `Need help with: ${activeTab.headline}`
                )
              }
              className={`inline-flex items-center gap-2 self-start md:self-auto rounded-xl px-5 py-2.5 text-sm font-semibold transition-all whitespace-nowrap ${activeTab.theme.ctaButtonClass}`}
            >
              <span>Start this scope</span>
              <ArrowRightIcon className="w-4 h-4" />
            </motion.button>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeTab.examples.map((example, idx) => (
              <motion.div
                key={example.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: idx * 0.05 }}
                whileHover={{ y: -5, scale: 1.015 }}
                className={`group flex flex-col justify-between rounded-2xl border bg-[#FAF8FF]/80 p-5 transition-all duration-200 ${activeTab.theme.cardRingClass} ${activeTab.theme.cardShadowHover}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <h4 className="font-display text-base font-bold text-[#0F1021]">
                      {example.title}
                    </h4>
                    <span
                      className={`inline-flex items-center gap-1 shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${activeTab.theme.pillClass}`}
                    >
                      <BoltIcon className="w-3 h-3" />
                      {example.turnaround}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {example.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-slate-500">
                    Shipped:{" "}
                    <span className="font-medium text-slate-800">
                      {example.output}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectTaskScope(
                        activeTab.id,
                        `Task: ${example.title} — `
                      )
                    }
                    className={`font-mono text-xs font-bold transition-transform group-hover:translate-x-0.5 whitespace-nowrap ${activeTab.theme.accentText}`}
                  >
                    Brief this →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Explicit Not-Included Boundary Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.35 }}
        className="rounded-2xl border border-rose-200/90 bg-gradient-to-r from-rose-50 via-white to-amber-50 px-5 py-4 shadow-[0_10px_28px_-12px_rgba(244,63,94,0.2)]"
      >
        <div className="flex items-start sm:items-center gap-3">
          <span className="mt-0.5 sm:mt-0 shrink-0 rounded-lg border border-rose-300 bg-rose-100 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-rose-700">
            Not Included
          </span>
          <p className="text-xs sm:text-sm text-slate-700">
            To protect our 48-hour shipping cadence, we do{" "}
            <span className="text-[#0F1021] font-bold">not</span> take on
            complex multi-month backend ERP systems, native iOS/Android App
            Store deployments, or live phone/video support.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
