import React from "react";

export function ShipChatLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="shipchat-cosmic-bg"
          x1="2"
          y1="3"
          x2="30"
          y2="29"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#A78BFA" />
          <stop offset="0.52" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="3"
        width="28"
        height="22"
        rx="7"
        fill="#161133"
        stroke="url(#shipchat-cosmic-bg)"
        strokeWidth="1.8"
      />
      <path
        d="M8.5 24.5L6.5 29.5L13 24.5"
        fill="#161133"
        stroke="url(#shipchat-cosmic-bg)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 8.5L11.5 16H16L14.5 21.5L20.5 14H16L17.5 8.5Z"
        fill="url(#shipchat-cosmic-bg)"
        stroke="url(#shipchat-cosmic-bg)"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Service3DBadgeIcon({
  accent,
}: {
  accent: "cyan" | "violet" | "amber" | "emerald";
}) {
  const palette = {
    cyan: {
      bg: "from-cyan-400/25 via-sky-500/15 to-indigo-600/20 border-cyan-300/35 shadow-[0_12px_28px_-8px_rgba(34,211,238,0.45)]",
      stop1: "#E0F2FE",
      stop2: "#22D3EE",
      stop3: "#2563EB",
    },
    violet: {
      bg: "from-violet-400/25 via-fuchsia-500/15 to-indigo-700/20 border-violet-300/35 shadow-[0_12px_28px_-8px_rgba(167,139,250,0.45)]",
      stop1: "#F3E8FF",
      stop2: "#C084FC",
      stop3: "#7C3AED",
    },
    amber: {
      bg: "from-amber-300/25 via-orange-400/15 to-rose-500/20 border-amber-200/35 shadow-[0_12px_28px_-8px_rgba(251,191,36,0.42)]",
      stop1: "#FEF3C7",
      stop2: "#FBBF24",
      stop3: "#EA580C",
    },
    emerald: {
      bg: "from-emerald-300/25 via-teal-400/15 to-cyan-500/20 border-emerald-300/35 shadow-[0_12px_28px_-8px_rgba(52,211,153,0.42)]",
      stop1: "#D1FAE5",
      stop2: "#34D399",
      stop3: "#0891B2",
    },
  }[accent];

  const gradId = `badge-3d-${accent}`;

  return (
    <div
      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br backdrop-blur-md ${palette.bg}`}
    >
      <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor={palette.stop1} />
            <stop offset="0.5" stopColor={palette.stop2} />
            <stop offset="1" stopColor={palette.stop3} />
          </linearGradient>
        </defs>
        {accent === "cyan" && (
          <>
            <polygon points="16,4 27,10 16,16 5,10" fill={`url(#${gradId})`} opacity="0.95" />
            <polygon points="5,10 16,16 16,28 5,22" fill={`url(#${gradId})`} opacity="0.55" />
            <polygon points="16,16 27,10 27,22 16,28" fill={`url(#${gradId})`} opacity="0.75" />
          </>
        )}
        {accent === "violet" && (
          <>
            <rect x="6" y="6" width="14" height="14" rx="4" fill={`url(#${gradId})`} opacity="0.92" />
            <rect x="12" y="12" width="14" height="14" rx="4" fill={`url(#${gradId})`} opacity="0.55" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          </>
        )}
        {accent === "amber" && (
          <>
            <circle cx="16" cy="16" r="10" fill={`url(#${gradId})`} opacity="0.92" />
            <path d="M17.5 9.5L12.5 16.5H16L14.5 22.5L19.5 15.5H16L17.5 9.5Z" fill="#161133" />
          </>
        )}
        {accent === "emerald" && (
          <>
            <path d="M7 18C7 11.9249 11.0294 7 16 7C20.9706 7 25 11.9249 25 18" stroke={`url(#${gradId})`} strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="16" cy="21" r="4.5" fill={`url(#${gradId})`} />
          </>
        )}
      </svg>
    </div>
  );
}

export function CheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M13.25 4.75L6.25 11.75L2.75 8.25"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 4L4 12M4 4L12 12"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDownIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BoltIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M9 1.75L3.5 9H8L7 14.25L12.5 7H8L9 1.75Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChatBubbleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2.5 4.5C2.5 3.39543 3.39543 2.5 4.5 2.5H11.5C12.6046 2.5 13.5 3.39543 13.5 4.5V9.5C13.5 10.6046 12.6046 11.5 11.5 11.5H6L3 13.75V11.5H4.5C3.39543 11.5 2.5 10.6046 2.5 9.5V4.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15 5L5 15M5 5L15 15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparklesIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 1.5L9.4 5.6L13.5 7L9.4 8.4L8 12.5L6.6 8.4L2.5 7L6.6 5.6L8 1.5Z"
        fill="currentColor"
      />
      <path
        d="M13 11L13.6 12.4L15 13L13.6 13.6L13 15L12.4 13.6L11 13L12.4 12.4L13 11Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MenuIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 5.5H16.5M3.5 10H16.5M3.5 14.5H16.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
