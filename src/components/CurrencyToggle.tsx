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
    size === "sm" ? "px-2.5 py-1 text-[11px]" : "px-3.5 py-1.5 text-xs sm:text-sm";

  const options: { id: Currency; label: string }[] = [
    { id: "INR", label: "₹ INR" },
    { id: "USD", label: "$ USD" },
  ];

  return (
    <div
      role="group"
      aria-label="Select pricing currency"
      className="relative inline-flex items-center rounded-full border border-white/15 bg-[#161133]/85 p-1 backdrop-blur-xl shadow-inner"
    >
      {options.map((opt) => {
        const isActive = currency === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            data-cursor="magnetic"
            onClick={() => onChange(opt.id)}
            aria-pressed={isActive}
            className={`relative z-10 ${paddingClass} rounded-full font-mono font-semibold transition-colors duration-150 ${
              isActive ? "text-slate-950" : "text-slate-300 hover:text-white"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 450, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-amber-200 via-violet-200 to-cyan-200 shadow-[0_0_18px_rgba(167,139,250,0.45)]"
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
