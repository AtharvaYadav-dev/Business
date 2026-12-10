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
        className="flex flex-wrap gap-2 rounded-2xl border border-slate-800/80 bg-[#0D1021]/90 p-1.5 backdrop-blur-md"
      >
        {DELIVERABLE_TABS.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTabId(tab.id)}
              className={`relative z-10 flex-1 min-w-[180px] rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-150 ${
                isActive ? "text-white" : "text-slate-400 hover:text-slate-100"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="deliverable-active-tab"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className={`absolute inset-0 -z-10 rounded-xl border bg-gradient-to-r ${tab.theme.tabGradient} shadow-lg`}
                />
              )}
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel with Crossfade & Dynamic Category Color Aura */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab.id}
          role="tabpanel"
          id={`panel-${activeTab.id}`}
          aria-labelledby={`tab-${activeTab.id}`}
          initial={{ opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.99 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0D1021]/90 p-6 sm:p-8 shadow-2xl"
        >
          {/* Ambient Category Glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br ${activeTab.theme.glowGradient} blur-3xl`}
          />

          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-slate-800/80">
            <div>
              <p
                className={`font-mono text-xs uppercase tracking-wider mb-2 ${activeTab.theme.accentText}`}
              >
                48-Hour Deliverable Scope
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                {activeTab.headline}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300/90 max-w-2xl">
                {activeTab.summary}
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() =>
                onSelectTaskScope(
                  activeTab.id,
                  `Need help with: ${activeTab.headline}`
                )
              }
              className={`inline-flex items-center gap-2 self-start md:self-auto rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${activeTab.theme.ctaClass}`}
            >
              <span>Start this scope</span>
              <ArrowRightIcon className="w-4 h-4" />
            </motion.button>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeTab.examples.map((example, idx) => (
              <motion.div
                key={example.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                className={`group flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#070812]/80 p-5 transition-colors ${activeTab.theme.cardHoverBorder}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h4 className="text-base font-medium text-slate-100">
                      {example.title}
                    </h4>
                    <span
                      className={`inline-flex items-center gap-1 shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${activeTab.theme.badgeBorder} ${activeTab.theme.badgeBg} ${activeTab.theme.badgeText}`}
                    >
                      <BoltIcon className="w-3 h-3" />
                      {example.turnaround}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {example.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-slate-500">
                    Shipped:{" "}
                    <span className="text-slate-300">{example.output}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectTaskScope(
                        activeTab.id,
                        `Task: ${example.title} — `
                      )
                    }
                    className={`font-mono text-xs transition-colors whitespace-nowrap ${activeTab.theme.accentText} hover:brightness-125`}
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
      <div className="rounded-xl border border-rose-500/25 bg-gradient-to-r from-rose-500/10 via-[#0D1021] to-amber-500/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <span className="mt-0.5 sm:mt-0 shrink-0 rounded-md border border-rose-500/35 bg-rose-500/15 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-rose-300">
            Not Included
          </span>
          <p className="text-xs sm:text-sm text-slate-300">
            To protect our 48-hour shipping cadence, we do{" "}
            <span className="text-white font-semibold">not</span> take on
            complex multi-month backend ERP systems, native iOS/Android App
            Store deployments, or live phone/video support.
          </p>
        </div>
      </div>
    </div>
  );
}
