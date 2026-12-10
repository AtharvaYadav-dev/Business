"use client";

import React from "react";
import { Currency } from "@/data/shipchat";

interface CurrencyToggleProps {
  currency: Currency;
  onChange: (currency: Currency) => void;
  size?: "sm" | "md";
}

export function CurrencyToggle({
  currency,
  onChange,
  size = "md",
}: CurrencyToggleProps) {
  const paddingClass = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-xs sm:text-sm";

  return (
    <div
      role="group"
      aria-label="Select pricing currency"
      className="inline-flex items-center rounded-lg border border-border-subtle bg-bg-elevated p-1"
    >
      <button
        type="button"
        onClick={() => onChange("INR")}
        aria-pressed={currency === "INR"}
        className={`${paddingClass} rounded-md font-mono font-medium transition-all duration-150 ${
          currency === "INR"
            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-sm"
            : "text-zinc-400 hover:text-zinc-200 border border-transparent"
        }`}
      >
        INR ₹
      </button>
      <button
        type="button"
        onClick={() => onChange("USD")}
        aria-pressed={currency === "USD"}
        className={`${paddingClass} rounded-md font-mono font-medium transition-all duration-150 ${
          currency === "USD"
            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-sm"
            : "text-zinc-400 hover:text-zinc-200 border border-transparent"
        }`}
      >
        USD $
      </button>
    </div>
  );
}
