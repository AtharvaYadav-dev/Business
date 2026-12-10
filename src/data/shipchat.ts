export type Currency = "INR" | "USD";

export type TaskCategoryId = "web" | "ui" | "automation";

export type ServiceFilterId = "all" | TaskCategoryId;

export type PlanId = "sprint" | "retainer";

/**
 * ============================================================================
 * CONTACT & WHATSAPP CONFIGURATION — SWAP IN 5 SECONDS
 * Format for WHATSAPP_NUMBER: "91XXXXXXXXXX" (country code + digits, no '+' or spaces)
 * Currently configured for Atharva: 919326392373 / atharva9131@gmail.com
 * ============================================================================
 */
export const WHATSAPP_NUMBER = "919326392373"; // Format: "91XXXXXXXXXX"
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const CONTACT_EMAIL = "atharva9131@gmail.com";

export interface ServiceShowcaseCard {
  id: string;
  filterKey: TaskCategoryId;
  planId: PlanId;
  title: string;
  summary: string;
  turnaroundTag: string;
  cursorText: string;
  accent: "cyan" | "violet" | "amber" | "emerald";
  deliverables: string[];
}

export const SERVICE_SHOWCASE_CARDS: ServiceShowcaseCard[] = [
  {
    id: "web",
    filterKey: "web",
    planId: "sprint",
    title: "Web & Landing Pages",
    summary:
      "High-converting Next.js marketing pages, launch funnels & responsive overhauls.",
    turnaroundTag: "48h",
    cursorText: "48h Sprint →",
    accent: "cyan",
    deliverables: [
      "Next.js / React marketing & launch sites",
      "SaaS waitlists with lead-capture webhooks",
      "Speed, SEO & mobile polish overhaul",
    ],
  },
  {
    id: "ui",
    filterKey: "ui",
    planId: "sprint",
    title: "UI & Frontend Sprints",
    summary:
      "Dashboard redesigns, reusable Tailwind components, checkout flows & bug fixes.",
    turnaroundTag: "48h",
    cursorText: "Preview",
    accent: "violet",
    deliverables: [
      "SaaS dashboard & table redesigns",
      "Onboarding, pricing & payment UI flows",
      "API wiring & responsive layout fixes",
    ],
  },
  {
    id: "automation",
    filterKey: "automation",
    planId: "sprint",
    title: "AI & Workflow Bots",
    summary:
      "WhatsApp/Instagram lead bots, CRM-to-Notion syncs & custom internal micro-tools.",
    turnaroundTag: "48h",
    cursorText: "48h Sprint →",
    accent: "amber",
    deliverables: [
      "WhatsApp & Instagram AI lead qualification",
      "CRM, Sheets, Notion & Slack pipelines",
      "Custom internal calculators & admin tools",
    ],
  },
  {
    id: "retainer",
    filterKey: "web",
    planId: "retainer",
    title: "Async Growth Retainer",
    summary:
      "Ongoing async task queue with 48h avg. turnaround & fast revisions within scope.",
    turnaroundTag: "48h",
    cursorText: "Start Chat",
    accent: "emerald",
    deliverables: [
      "1 active task at a time from your backlog",
      "Dedicated WhatsApp / Slack channel with Atharva",
      "Fast async revisions in scope • Pause anytime",
    ],
  },
];

export interface ShippedProofExample {
  id: string;
  filterKey: TaskCategoryId;
  categoryLabel: string;
  title: string;
  turnaround: string;
  problemSolved: string;
  outputShipped: string;
  previewNote: string;
  accent: "cyan" | "violet" | "amber";
}

export const SHIPPED_PROOF_EXAMPLES: ShippedProofExample[] = [
  {
    id: "proof-d2c",
    filterKey: "web",
    categoryLabel: "Landing Pages & Web",
    title: "D2C Skincare Launch Funnel",
    turnaround: "36h",
    problemSolved:
      "Slow legacy template was hurting mobile paid-ad conversion rates.",
    outputShipped:
      "Custom Next.js landing page, WhatsApp order capture & pre-recorded async Loom walkthrough.",
    previewNote: "Example Sprint • Staging Repo + Vercel Preview",
    accent: "cyan",
  },
  {
    id: "proof-saas",
    filterKey: "ui",
    categoryLabel: "UI & Frontend Sprints",
    title: "B2B SaaS Onboarding & Dashboard Fix",
    turnaround: "44h",
    problemSolved:
      "High step-2 signup drop-off and broken data tables on tablet viewports.",
    outputShipped:
      "Responsive Tailwind UI refactor, clean PR #142, and pre-recorded async Loom walkthrough.",
    previewNote: "Example Sprint • GitHub PR + Staging Link",
    accent: "violet",
  },
  {
    id: "proof-bot",
    filterKey: "automation",
    categoryLabel: "AI & Workflow Automations",
    title: "WhatsApp + AI Lead Triage Pipeline",
    turnaround: "28h",
    problemSolved:
      "Founder spent 90 mins/day manually sorting DM leads into spreadsheets.",
    outputShipped:
      "Automated WhatsApp webhook + AI lead scorer syncing qualified leads straight to Notion & Slack.",
    previewNote: "Example Sprint • Live Webhook + Runbook",
    accent: "amber",
  },
];

export const FILTER_PILLS: { id: ServiceFilterId; label: string }[] = [
  { id: "all", label: "All Services" },
  { id: "web", label: "48h Landing Pages" },
  { id: "ui", label: "UI Sprints" },
  { id: "automation", label: "AI & Automations" },
];

export interface MetricItem {
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: string;
  accentClass: string;
}

export function getStatsMetrics(currency: Currency): MetricItem[] {
  return [
    {
      value: "48h",
      numericTarget: 48,
      suffix: "h",
      label: "Avg. Delivery",
      accentClass: "from-cyan-300 to-sky-400",
    },
    {
      value: "0",
      numericTarget: 0,
      suffix: "",
      label: "Sales Calls",
      accentClass: "from-amber-200 to-orange-300",
    },
    {
      value: currency === "INR" ? "₹7,999" : "$149",
      label: currency === "INR" ? "Starting Sprint (INR)" : "Starting Sprint (USD)",
      accentClass: "from-violet-300 to-fuchsia-300",
    },
    {
      value: "100%",
      numericTarget: 100,
      suffix: "%",
      label: "Async Chat & Loom",
      accentClass: "from-emerald-300 to-teal-300",
    },
  ];
}

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Drop Brief in Chat",
    description:
      "Send text bullets, Figma links, voice notes, or a pre-recorded async Loom on WhatsApp, Slack, or Linear. Zero discovery calls.",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    step: "02",
    title: "I Build & Ship Async",
    description:
      "Direct async execution by Atharva (atharva9131@gmail.com) across IST, EU & US hours with daily text and pre-recorded Loom updates.",
    gradient: "from-violet-400 to-fuchsia-400",
  },
  {
    step: "03",
    title: "Review & Iterate in 48h",
    description:
      "Test your live staging URL or pull request within 48 hours and request fast async revisions within scope until signed off.",
    gradient: "from-amber-300 to-orange-400",
  },
];

export interface ComparisonRow {
  dimension: string;
  oldWay: string;
  shipChat: string;
}

export function getComparisonRows(currency: Currency): ComparisonRow[] {
  return [
    {
      dimension: "Kickoff & Brief",
      oldWay: "Endless 45-min Zoom discovery calls & proposal delays",
      shipChat: "Drop a 2-min text, voice note, or pre-recorded Loom in chat",
    },
    {
      dimension: "Pricing",
      oldWay: "Hourly billing surprises & vague retainer estimates",
      shipChat:
        currency === "INR"
          ? "Fixed flat pricing in INR (₹7,999 sprint / ₹24,999 mo) upfront"
          : "Fixed flat pricing in USD ($149 sprint / $499 mo) upfront",
    },
    {
      dimension: "Ownership & Speed",
      oldWay: "Account manager handoffs & 2–4 week delays",
      shipChat: "Direct build by Atharva on a 48-hour shipping cadence",
    },
    {
      dimension: "Updates",
      oldWay: "Chasing status updates or sitting in weekly syncs",
      shipChat: "Live staging links, clean PRs & pre-recorded async Looms",
    },
  ];
}

export interface PricingPlan {
  id: PlanId;
  name: string;
  badge?: string;
  price: Record<Currency, string>;
  cadence: Record<Currency, string>;
  bestFor: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "sprint",
    name: "48-Hour Rapid Sprint",
    badge: "One-Time",
    price: {
      INR: "₹7,999",
      USD: "$149",
    },
    cadence: {
      INR: "one-time",
      USD: "one-time",
    },
    bestFor:
      "Single landing page, urgent UI sprint, or one complete AI/workflow automation.",
    features: [
      "1 focused 48-hour deliverable",
      "Up to 2 rounds of async revisions included",
      "Full Next.js / React source code handover",
      "Direct async execution by Atharva — zero live calls",
    ],
    ctaLabel: "Claim 48h Sprint",
    highlighted: false,
  },
  {
    id: "retainer",
    name: "Async Growth Retainer",
    badge: "Most Popular",
    price: {
      INR: "₹24,999",
      USD: "$499",
    },
    cadence: {
      INR: "/ mo",
      USD: "/ mo",
    },
    bestFor:
      "Founders & D2C/SaaS brands shipping continuously without hiring full-time.",
    features: [
      "Active backlog queue (1 focused task shipped at a time)",
      "Average 48-hour delivery per scoped task",
      "Fast async revisions within active task scope (48h clock resets on major scope changes)",
      "Dedicated WhatsApp / Slack build channel with Atharva",
      "Pause or cancel anytime",
    ],
    ctaLabel: "Start Monthly Pass",
    highlighted: true,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export function getFaqItems(currency: Currency): FaqItem[] {
  return [
    {
      question: "How do I share requirements without Zoom calls?",
      answer:
        "Send whatever takes you 2 minutes: text bullets, docs, Figma links, screenshots, voice notes, or a pre-recorded async Loom screen walkthrough via WhatsApp, Slack, or email. Any Loom we send back is also pre-recorded—never a live call.",
    },
    {
      question: "What happens if a task is bigger than 48 hours?",
      answer:
        "I split larger builds into clear 48-hour milestones before starting. You receive working, reviewable progress on a live staging link or pull request every 2 days instead of waiting weeks.",
    },
    {
      question: "How do payments work?",
      answer:
        currency === "INR"
          ? "For Indian founders paying in INR: pay seamlessly via UPI, NEFT/IMPS bank transfer, or Razorpay before kickoff (₹7,999 per 48h sprint or ₹24,999/mo retainer)."
          : "For international founders paying in USD: pay seamlessly via Stripe, Wise, or PayPal before kickoff ($149 per 48h sprint or $499/mo retainer).",
    },
    {
      question: "How do async revisions work without breaking the 48h SLA?",
      answer:
        "The 48-Hour Rapid Sprint includes up to 2 rounds of async revisions. The Async Growth Retainer includes fast async revisions within the active task scope (the 48h clock resets only on major scope changes).",
    },
    {
      question: "What is excluded from 48-hour sprints?",
      answer:
        "To keep turnaround fast, multi-month custom ERP backends, native iOS/Android App Store publishing, and live phone or video calls are excluded.",
    },
  ];
}

export function buildWhatsAppBriefUrl(params: {
  currency: Currency;
  plan?: PlanId;
  taskLabel?: string;
  brief?: string;
  name?: string;
  contact?: string;
}): string {
  const selectedPlan =
    PRICING_PLANS.find((p) => p.id === (params.plan ?? "sprint")) ??
    PRICING_PLANS[0];
  const planSummary = `${selectedPlan.name} (${selectedPlan.price[params.currency]} ${selectedPlan.cadence[params.currency]})`;

  const lines = [
    "Hi Atharva (ShipChat)! Dropping an async brief (zero calls needed):",
    "",
    `• Plan & Currency: ${planSummary} [${params.currency}]`,
    `• Target Task / Goal: ${params.taskLabel || "48h Web / UI / Automation Sprint"}`,
    `• Link / Loom / Brief Notes: ${params.brief?.trim() || "[Paste Figma, Notion, doc, or pre-recorded Loom link here]"}`,
    "• Target Timeline: 48h sprint",
  ];

  if (params.name?.trim()) {
    lines.push(`• Name: ${params.name.trim()}`);
  }
  if (params.contact?.trim()) {
    lines.push(`• Reply Contact: ${params.contact.trim()}`);
  }

  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
}
