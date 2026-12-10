"use client";

import React from "react";
import { motion } from "framer-motion";
import { Currency } from "@/data/shipchat";

interface CurrencyToggleProps {
  currency: Currency;
  onChange: (currency: Currency) => void;
  size?: "sm" | "md";
  layoutId?: string;
}

export function CurrencyToggle({
  currency,
  onChange,
  size = "md",
  layoutId = "currency-pill",
}: CurrencyToggleProps) {
  const paddingClass =
    size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-xs sm:text-sm";

  const options: { id: Currency; label: string }[] = [
    { id: "INR", label: "INR ₹" },
    { id: "USD", label: "USD $" },
  ];

  return (
    <div
      role="group"
      aria-label="Select pricing currency"
      className="relative inline-flex items-center rounded-xl border border-slate-700/60 bg-[#0D1021]/90 p-1 shadow-inner backdrop-blur-md"
    >
      {options.map((opt) => {
        const isActive = currency === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={isActive}
            className={`relative z-10 ${paddingClass} rounded-lg font-mono font-medium transition-colors duration-150 ${
              isActive ? "text-slate-950" : "text-slate-400 hover:text-slate-100"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-lg bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-300 shadow-[0_0_18px_rgba(16,185,129,0.4)]"
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
