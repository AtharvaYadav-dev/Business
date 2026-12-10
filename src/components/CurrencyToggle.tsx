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
    size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-xs sm:text-sm";

  const options: { id: Currency; label: string }[] = [
    { id: "INR", label: "INR ₹" },
    { id: "USD", label: "USD $" },
  ];

  return (
    <div
      role="group"
      aria-label="Select pricing currency"
      className="relative inline-flex items-center rounded-2xl border border-violet-200/80 bg-white/90 p-1 shadow-[0_8px_24px_-6px_rgba(139,92,246,0.2)] backdrop-blur-md"
    >
      {options.map((opt) => {
        const isActive = currency === opt.id;
        return (
          <motion.button
            key={opt.id}
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => onChange(opt.id)}
            aria-pressed={isActive}
            className={`relative z-10 ${paddingClass} rounded-xl font-mono font-semibold transition-colors duration-150 ${
              isActive ? "text-white" : "text-slate-600 hover:text-slate-950"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 450, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-cyan-500 via-violet-600 to-pink-500 shadow-[0_6px_18px_-4px_rgba(124,58,237,0.55)]"
              />
            )}
            {opt.label}
          </motion.button>
        );
      })}
    </div>
  );
}
