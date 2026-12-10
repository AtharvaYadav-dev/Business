"use client";

import React, { useState } from "react";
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
      {/* Tab Controls */}
      <div
        role="tablist"
        aria-label="What ShipChat delivers in 48 hours"
        className="flex flex-wrap gap-2 rounded-xl border border-border-subtle bg-bg-elevated p-1.5"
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
              className={`flex-1 min-w-[180px] rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-zinc-900 text-zinc-50 border border-zinc-700 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200 border border-transparent"
              }`}
            >
              {tab.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Active Tab Panel */}
      <div
        role="tabpanel"
        id={`panel-${activeTab.id}`}
        aria-labelledby={`tab-${activeTab.id}`}
        className="rounded-2xl border border-border-subtle bg-bg-elevated p-6 sm:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-6 border-b border-border-subtle">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-2">
              48-Hour Deliverable Scope
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-zinc-50">
              {activeTab.headline}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">
              {activeTab.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onSelectTaskScope(
                activeTab.id,
                `Need help with: ${activeTab.headline}`
              )
            }
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 hover:bg-emerald-500/20 transition-colors whitespace-nowrap"
          >
            Start this scope
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeTab.examples.map((example) => (
            <div
              key={example.title}
              className="group flex flex-col justify-between rounded-xl border border-border-subtle bg-bg-primary/70 p-5 transition-colors hover:border-zinc-700"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="text-base font-medium text-zinc-100">
                    {example.title}
                  </h4>
                  <span className="inline-flex items-center gap-1 shrink-0 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
                    <BoltIcon className="w-3 h-3" />
                    {example.turnaround}
                  </span>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {example.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-zinc-500">
                  Shipped: <span className="text-zinc-300">{example.output}</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectTaskScope(
                      activeTab.id,
                      `Task: ${example.title} — `
                    )
                  }
                  className="font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
                >
                  Brief this →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Explicit Not-Included Boundary Strip */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <span className="mt-0.5 sm:mt-0 shrink-0 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            Not Included
          </span>
          <p className="text-xs sm:text-sm text-zinc-400">
            To protect our 48-hour shipping cadence, we do{" "}
            <span className="text-zinc-200 font-medium">not</span> take on
            complex multi-month backend ERP systems, native iOS/Android App
            Store deployments, or live phone/video support.
          </p>
        </div>
      </div>
    </div>
  );
}
