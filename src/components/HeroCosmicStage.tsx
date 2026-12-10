"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BoltIcon, CheckIcon } from "./Icons";

export function HeroCosmicStage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const layerBackX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const layerBackY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const layerMidX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const layerMidY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const layerFrontX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const layerFrontY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[360px] sm:min-h-[430px] lg:h-[460px] w-full max-w-full overflow-hidden rounded-[26px] sm:rounded-[30px] border border-white/15 bg-gradient-to-br from-[#191338]/95 via-[#110D29]/95 to-[#090818] shadow-[0_28px_80px_-18px_rgba(139,92,246,0.38)]"
    >
      {/* Inner Specular Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[26px] sm:rounded-[30px] ring-1 ring-inset ring-white/15"
      />

      {/* Toned-Down Atmospheric Glows (opacity 35-45% so foreground card stays crisp) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-12 h-56 w-56 sm:h-64 sm:w-64 rounded-full bg-amber-300/20 opacity-40 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-4 h-52 w-52 sm:h-60 sm:w-60 rounded-full bg-violet-500/25 opacity-45 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-6 h-48 w-48 sm:h-52 sm:w-52 rounded-full bg-cyan-400/20 opacity-40 blur-[85px]"
      />

      {/* Back Layer: Toned-down Iridescent Arch + Spheres */}
      <motion.div
        style={{ x: layerBackX, y: layerBackY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
      >
        <svg
          viewBox="0 0 460 440"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient
              id="arch-grad"
              x1="120"
              y1="50"
              x2="360"
              y2="270"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FDE68A" stopOpacity="0.85" />
              <stop offset="0.45" stopColor="#C084FC" stopOpacity="0.75" />
              <stop offset="1" stopColor="#22D3EE" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient
              id="arch-inner"
              x1="160"
              y1="85"
              x2="330"
              y2="250"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FFFFFF" stopOpacity="0.5" />
              <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.15" />
            </linearGradient>
            <radialGradient id="golden-orb" cx="0.32" cy="0.3" r="0.68">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="45%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.8" />
            </radialGradient>
            <radialGradient id="cyan-orb" cx="0.3" cy="0.28" r="0.7">
              <stop offset="0%" stopColor="#ECFEFF" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#4F46E5" />
            </radialGradient>
          </defs>

          <path
            d="M115 275C115 160 185 88 282 88C346 88 392 122 414 176"
            stroke="url(#arch-grad)"
            strokeWidth="24"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M115 275C115 160 185 88 282 88C346 88 392 122 414 176"
            stroke="url(#arch-inner)"
            strokeWidth="5"
            strokeLinecap="round"
          />

          <circle cx="332" cy="126" r="28" fill="url(#golden-orb)" opacity="0.75" />
          <circle cx="118" cy="106" r="16" fill="url(#cyan-orb)" opacity="0.75" />
        </svg>
      </motion.div>

      {/* Mid Layer: Subtle Floating Glass Cubes */}
      <motion.div
        style={{ x: layerMidX, y: layerMidY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-45"
      >
        <div className="absolute top-12 left-4 sm:top-10 sm:left-6 w-14 h-14 sm:w-16 sm:h-16 animate-float-slow">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            className="w-full h-full drop-shadow-[0_12px_20px_rgba(34,211,238,0.2)]"
          >
            <polygon
              points="50,12 86,32 50,52 14,32"
              fill="rgba(224,242,254,0.45)"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.2"
            />
            <polygon
              points="14,32 50,52 50,90 14,70"
              fill="rgba(139,92,246,0.35)"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
            />
            <polygon
              points="50,52 86,32 86,70 50,90"
              fill="rgba(56,189,248,0.35)"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        <div className="absolute top-28 right-4 sm:top-24 sm:right-6 w-16 h-16 sm:w-20 sm:h-20 animate-float-alt">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            className="w-full h-full drop-shadow-[0_14px_24px_rgba(251,191,36,0.2)]"
          >
            <polygon
              points="50,12 86,32 50,52 14,32"
              fill="rgba(253,230,138,0.42)"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="1.2"
            />
            <polygon
              points="14,32 50,52 50,90 14,70"
              fill="rgba(192,132,252,0.35)"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
            />
            <polygon
              points="50,52 86,32 86,70 50,90"
              fill="rgba(253,186,116,0.35)"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.2"
            />
          </svg>
        </div>
      </motion.div>

      {/* Horizon Depth Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070614] via-[#120E2D]/70 to-transparent"
      />

      {/* Foreground Layer: High-Contrast #launch-sprint Preview Card */}
      <motion.div
        style={{ x: layerFrontX, y: layerFrontY }}
        className="relative z-20 flex h-full flex-col justify-end p-4 sm:p-6"
      >
        <div
          id="launch-sprint"
          className="rounded-2xl bg-[#0B0D1E]/95 border border-white/15 p-4 sm:p-5 shadow-2xl space-y-3.5"
        >
          {/* Anchored Status Badges inside Card Header (zero floating clutter) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950">
                <BoltIcon className="w-3.5 h-3.5" />
              </span>
              <span className="font-mono text-xs font-semibold text-white truncate">
                #launch-sprint
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                2 slots open
              </span>
              <span className="inline-flex items-center rounded-full border border-cyan-400/45 bg-cyan-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-200">
                0 Zoom Calls
              </span>
            </div>
          </div>

          <div className="space-y-2.5 text-xs sm:text-[13px]">
            <div className="rounded-xl border border-white/15 bg-[#121631] px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-amber-200 mb-1">
                <span>Founder Brief • WhatsApp</span>
                <span className="text-slate-300">Mon 10:15 AM</span>
              </div>
              <p className="text-slate-200 leading-relaxed">
                &ldquo;Need a Next.js landing page + currency toggle +
                WhatsApp lead intake before Thursday.&rdquo;
              </p>
            </div>

            <div className="rounded-xl border border-emerald-400/40 bg-[#0D1F22] px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-emerald-200 mb-1">
                <span className="inline-flex items-center gap-1 font-semibold text-white">
                  <CheckIcon className="w-3.5 h-3.5 text-emerald-300" />
                  Atharva • ShipChat Update
                </span>
                <span className="rounded-md bg-emerald-500/25 border border-emerald-400/40 px-2 py-0.5 font-semibold text-emerald-200">
                  Shipped in 32h
                </span>
              </div>
              <p className="text-slate-200 leading-relaxed">
                Staging link live +{" "}
                <span className="text-white font-medium">
                  pre-recorded async Loom walkthrough
                </span>{" "}
                sent. Zero live calls needed.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
