"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BoltIcon, CheckIcon } from "./Icons";

export function HeroCosmicStage() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const layerBackX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const layerBackY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const layerMidX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const layerMidY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const layerFrontX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const layerFrontY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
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
      className="relative h-[430px] sm:h-[470px] w-full overflow-hidden rounded-[30px] border border-white/15 bg-gradient-to-br from-[#23194B]/90 via-[#151032]/95 to-[#0D0A1E] shadow-[0_32px_90px_-16px_rgba(139,92,246,0.45)]"
    >
      {/* Inner Top Specular Border Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[30px] ring-1 ring-inset ring-white/15"
      />

      {/* Atmospheric Twilight Sky & Warm Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-12 h-72 w-72 rounded-full bg-amber-300/25 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-6 h-64 w-64 rounded-full bg-violet-500/30 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 h-56 w-56 rounded-full bg-cyan-400/25 blur-[85px]"
      />

      {/* Back Layer: Iridescent Metallic Arch + Horizon Cloud Mist */}
      <motion.div
        style={{ x: layerBackX, y: layerBackY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <svg
          viewBox="0 0 460 440"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full opacity-95"
        >
          <defs>
            <linearGradient id="arch-grad" x1="120" y1="50" x2="360" y2="270" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE68A" stopOpacity="0.95" />
              <stop offset="0.45" stopColor="#C084FC" stopOpacity="0.85" />
              <stop offset="1" stopColor="#22D3EE" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="arch-inner" x1="160" y1="85" x2="330" y2="250" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.2" />
            </linearGradient>
            <radialGradient id="golden-orb" cx="0.32" cy="0.3" r="0.68">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="45%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.85" />
            </radialGradient>
            <radialGradient id="cyan-orb" cx="0.3" cy="0.28" r="0.7">
              <stop offset="0%" stopColor="#ECFEFF" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#4F46E5" />
            </radialGradient>
          </defs>

          {/* Curved Metallic/Iridescent Arch */}
          <path
            d="M115 275C115 160 185 88 282 88C346 88 392 122 414 176"
            stroke="url(#arch-grad)"
            strokeWidth="26"
            strokeLinecap="round"
            opacity="0.38"
          />
          <path
            d="M115 275C115 160 185 88 282 88C346 88 392 122 414 176"
            stroke="url(#arch-inner)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Glowing Spheres */}
          <circle cx="332" cy="126" r="34" fill="url(#golden-orb)" />
          <circle cx="321" cy="115" r="9" fill="#FFFFFF" opacity="0.45" />
          <circle cx="118" cy="106" r="19" fill="url(#cyan-orb)" />
        </svg>
      </motion.div>

      {/* Mid Layer: Floating Glossy Glass Cubes */}
      <motion.div
        style={{ x: layerMidX, y: layerMidY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {/* Top-left translucent glass cube */}
        <div className="absolute top-10 left-8 w-20 h-20 animate-float-slow">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_14px_24px_rgba(34,211,238,0.28)]">
            <defs>
              <linearGradient id="cube1-top" x1="15" y1="10" x2="85" y2="50" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E0F2FE" stopOpacity="0.72" />
                <stop offset="1" stopColor="#A78BFA" stopOpacity="0.32" />
              </linearGradient>
              <linearGradient id="cube1-left" x1="15" y1="30" x2="50" y2="90" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8B5CF6" stopOpacity="0.48" />
                <stop offset="1" stopColor="#1E1B4B" stopOpacity="0.65" />
              </linearGradient>
              <linearGradient id="cube1-right" x1="50" y1="30" x2="85" y2="90" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38BDF8" stopOpacity="0.45" />
                <stop offset="1" stopColor="#312E81" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <polygon points="50,12 86,32 50,52 14,32" fill="url(#cube1-top)" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
            <polygon points="14,32 50,52 50,90 14,70" fill="url(#cube1-left)" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
            <polygon points="50,52 86,32 86,70 50,90" fill="url(#cube1-right)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
          </svg>
        </div>

        {/* Right glossy peach-violet glass cube */}
        <div className="absolute top-36 right-7 w-24 h-24 animate-float-alt">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_18px_32px_rgba(251,191,36,0.26)]">
            <defs>
              <linearGradient id="cube2-top" x1="14" y1="12" x2="86" y2="52" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE68A" stopOpacity="0.7" />
                <stop offset="1" stopColor="#C084FC" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="cube2-left" x1="14" y1="32" x2="50" y2="90" gradientUnits="userSpaceOnUse">
                <stop stopColor="#C084FC" stopOpacity="0.5" />
                <stop offset="1" stopColor="#1E1B4B" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="cube2-right" x1="50" y1="32" x2="86" y2="90" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDBA74" stopOpacity="0.52" />
                <stop offset="1" stopColor="#4C1D95" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <polygon points="50,12 86,32 50,52 14,32" fill="url(#cube2-top)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
            <polygon points="14,32 50,52 50,90 14,70" fill="url(#cube2-left)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
            <polygon points="50,52 86,32 86,70 50,90" fill="url(#cube2-right)" stroke="rgba(255,255,255,0.32)" strokeWidth="1.2" />
          </svg>
        </div>
      </motion.div>

      {/* Soft Cosmic Clouds & Horizon Water Reflection Shimmer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090617] via-[#1B1342]/75 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 inset-x-8 h-10 rounded-full bg-gradient-to-r from-cyan-400/20 via-violet-300/25 to-amber-300/20 blur-xl animate-water-pulse"
      />

      {/* Foreground Layer: Live Async Status Glass Card */}
      <motion.div
        style={{ x: layerFrontX, y: layerFrontY }}
        className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-medium text-emerald-200 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            2 async slots open
          </span>
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] text-amber-200 backdrop-blur-md">
            0 Zoom Calls
          </span>
        </div>

        {/* Frosted Glass Live Sprint Card */}
        <div className="glass-surface rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950">
                <BoltIcon className="w-3.5 h-3.5" />
              </span>
              <span className="font-mono text-xs font-semibold text-white">
                async-channel • #launch-sprint
              </span>
            </div>
            <span className="font-mono text-[11px] text-cyan-300">
              SLA: 48h
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="rounded-xl border border-white/10 bg-black/25 px-3 py-2.5 text-slate-200">
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber-300 block mb-0.5">
                Founder Brief • WhatsApp
              </span>
              &ldquo;Need a Next.js landing page + pricing toggle + WhatsApp
              lead form before Thursday.&rdquo;
            </div>

            <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-2.5 text-slate-100">
              <div className="flex items-center justify-between font-mono text-[10px] text-emerald-300 mb-0.5">
                <span className="inline-flex items-center gap-1">
                  <CheckIcon className="w-3 h-3" />
                  ShipChat Update
                </span>
                <span>Shipped in 32h</span>
              </div>
              Staging link live + Loom walkthrough sent. Ready for async
              review.
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
