"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "magnetic" | "explore";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [exploreLabel, setExploreLabel] = useState("48h Sprint →");
  const [isPressed, setIsPressed] = useState(false);

  // Raw pointer coords
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Magnetic target coords for outer ring
  const ringTargetX = useMotionValue(-100);
  const ringTargetY = useMotionValue(-100);

  // Dual-layer spring physics: crisp dot + silky trailing ring
  const dotX = useSpring(rawX, { stiffness: 950, damping: 46, mass: 0.18 });
  const dotY = useSpring(rawY, { stiffness: 950, damping: 46, mass: 0.18 });

  const ringX = useSpring(ringTargetX, { stiffness: 250, damping: 24, mass: 0.45 });
  const ringY = useSpring(ringTargetY, { stiffness: 250, damping: 24, mass: 0.45 });

  useEffect(() => {
    const fineDesktop = window.matchMedia(
      "(pointer: fine) and (hover: hover) and (min-width: 1024px)"
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const shouldEnable = fineDesktop.matches && !reducedMotion.matches;
      setEnabled(shouldEnable);
      if (shouldEnable) {
        document.body.classList.add("shipchat-custom-cursor");
      } else {
        document.body.classList.remove("shipchat-custom-cursor");
        setVisible(false);
      }
    };

    updateAvailability();
    fineDesktop.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);

    return () => {
      document.body.classList.remove("shipchat-custom-cursor");
      fineDesktop.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      setVisible(true);
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>("[data-cursor]");

      if (!cursorEl) {
        setMode("default");
        ringTargetX.set(e.clientX);
        ringTargetY.set(e.clientY);
        return;
      }

      const cursorType = cursorEl.getAttribute("data-cursor");
      if (cursorType === "explore") {
        setMode("explore");
        setExploreLabel(
          cursorEl.getAttribute("data-cursor-text") || "48h Sprint →"
        );
        ringTargetX.set(e.clientX);
        ringTargetY.set(e.clientY);
      } else if (cursorType === "magnetic") {
        setMode("magnetic");
        const rect = cursorEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = Math.max(-18, Math.min(18, (centerX - e.clientX) * 0.32));
        const pullY = Math.max(-14, Math.min(14, (centerY - e.clientY) * 0.32));
        ringTargetX.set(e.clientX + pullX);
        ringTargetY.set(e.clientY + pullY);
      } else {
        setMode("default");
        ringTargetX.set(e.clientX);
        ringTargetY.set(e.clientY);
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [enabled, rawX, rawY, ringTargetX, ringTargetY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Trailing Outer Ring / Context Explore Pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? (mode === "explore" ? 0.92 : 1.24) : 1,
          width: mode === "explore" ? "auto" : mode === "magnetic" ? 50 : 34,
          height: mode === "explore" ? 32 : mode === "magnetic" ? 50 : 34,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full backdrop-blur-md transition-colors duration-200 ${
          mode === "explore"
            ? "px-3.5 border border-amber-200/45 bg-gradient-to-r from-violet-600/90 via-indigo-600/90 to-cyan-500/90 shadow-[0_0_28px_rgba(167,139,250,0.55)]"
            : mode === "magnetic"
              ? "border border-cyan-300/70 bg-violet-500/15 shadow-[0_0_26px_rgba(34,211,238,0.45)]"
              : "border border-violet-300/45 bg-violet-400/5 shadow-[0_0_16px_rgba(139,92,246,0.22)]"
        }`}
      >
        <AnimatePresence mode="wait">
          {mode === "explore" && (
            <motion.span
              key={exploreLabel}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.14 }}
              className="font-mono text-[11px] font-semibold tracking-wide text-white whitespace-nowrap"
            >
              {exploreLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Crisp Inner Dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && mode !== "explore" ? 1 : 0,
          scale: isPressed ? 0.65 : mode === "magnetic" ? 0.75 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-gradient-to-br from-cyan-300 via-white to-amber-200 shadow-[0_0_12px_rgba(34,211,238,0.9)]"
      />
    </div>
  );
}
