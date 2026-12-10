"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/data/shipchat";
import { ChevronDownIcon } from "./Icons";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-bg-elevated overflow-hidden">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-zinc-900/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/60"
              >
                <span className="text-base font-medium text-zinc-100">
                  {item.question}
                </span>
                <ChevronDownIcon
                  className={`w-4 h-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-emerald-400" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-6 pb-5 text-sm sm:text-base leading-relaxed text-zinc-400"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
