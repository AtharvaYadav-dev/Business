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
  filterMatch: ServiceFilterId[];
  planId: PlanId;
  previewId: string;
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
    filterMatch: ["all", "web"],
    planId: "sprint",
    previewId: "proof-d2c",
    title: "Web & Landing Pages",
    summary:
      "High-converting Next.js marketing pages, launch funnels & mobile speed overhauls.",
    turnaroundTag: "48h",
    cursorText: "Preview Sprint →",
    accent: "cyan",
    deliverables: [
      "Next.js / React marketing & launch sites",
      "SaaS waitlists with lead-capture webhooks",
      "Core Web Vitals & mobile layout polish",
    ],
  },
  {
    id: "ui",
    filterKey: "ui",
    filterMatch: ["all", "ui"],
    planId: "sprint",
    previewId: "proof-saas",
    title: "UI & Frontend Sprints",
    summary:
      "Dashboard redesigns, reusable Tailwind components, checkout flows & bug fixes.",
    turnaroundTag: "48h",
    cursorText: "Preview Sprint →",
    accent: "violet",
    deliverables: [
      "SaaS dashboard & data-table redesigns",
      "Onboarding, pricing & payment UI flows",
      "API wiring & cross-browser bug fixes",
    ],
  },
  {
    id: "automation",
    filterKey: "automation",
    filterMatch: ["all", "automation"],
    planId: "sprint",
    previewId: "proof-bot",
    title: "AI & Workflow Bots",
    summary:
      "WhatsApp/Instagram lead bots, CRM-to-Notion syncs & custom internal micro-tools.",
    turnaroundTag: "48h",
    cursorText: "Preview Sprint →",
    accent: "amber",
    deliverables: [
      "WhatsApp & Instagram AI lead qualification",
      "CRM, Sheets, Notion & Slack pipelines",
      "Custom calculators & lightweight admin tools",
    ],
  },
  {
    id: "retainer",
    filterKey: "web",
    filterMatch: ["all"],
    planId: "retainer",
    previewId: "proof-retainer",
    title: "Async Growth Retainer",
    summary:
      "Ongoing build queue for founders shipping new pages, UI & automations every week.",
    turnaroundTag: "Monthly",
    cursorText: "Preview Pass →",
    accent: "emerald",
    deliverables: [
      "1 active task at a time from your backlog",
      "Dedicated WhatsApp / Slack build channel",
      "Fast revisions in scope • Pause anytime",
    ],
  },
];

export interface TimelineMilestone {
  hour: string;
  milestone: string;
  detail: string;
}

export interface ShippedProofExample {
  id: string;
  filterKey: TaskCategoryId;
  planId: PlanId;
  showInProofGrid: boolean;
  categoryLabel: string;
  title: string;
  turnaround: string;
  beforeMetric: string;
  afterMetric: string;
  problemSolved: string;
  outputShipped: string;
  previewNote: string;
  demoUrl: string;
  walkthroughUrl: string;
  demoLabel: string;
  scopeBoundary: string;
  stack: string[];
  scopeHighlights: string[];
  timelineBreakdown: TimelineMilestone[];
  previewMock: {
    badge: string;
    headline: string;
    metrics: { label: string; value: string }[];
    flowSteps: string[];
  };
  accent: "cyan" | "violet" | "amber" | "emerald";
}

export const SHIPPED_PROOF_EXAMPLES: ShippedProofExample[] = [
  {
    id: "proof-d2c",
    filterKey: "web",
    planId: "sprint",
    showInProofGrid: true,
    categoryLabel: "Landing Pages & Web",
    title: "D2C Skincare Launch Funnel",
    turnaround: "36h",
    beforeMetric: "3.9s mobile LCP",
    afterMetric: "1.1s LCP + 1-tap order",
    problemSolved:
      "Slow legacy template was leaking mobile paid-ad traffic before checkout.",
    outputShipped:
      "Custom Next.js landing page with instant WhatsApp SKU order capture.",
    previewNote: "Example Sprint • Staging Repo",
    demoUrl: "#", // <-- Replace with live Vercel preview URL
    walkthroughUrl: "#", // <-- Replace with pre-recorded Loom walkthrough URL
    demoLabel: "Preview Scope",
    scopeBoundary:
      "Covers 1 focused launch page + WhatsApp order webhook; multi-page e-commerce catalogs split into milestones.",
    stack: ["Next.js 14", "Tailwind CSS", "WhatsApp Webhook"],
    scopeHighlights: [
      "Conversion-focused hero + social proof + bundle selector",
      "Sticky mobile WhatsApp order drawer with pre-filled SKU brief",
      "Clean Vercel-ready repository with zero external bloat",
    ],
    timelineBreakdown: [
      {
        hour: "00h",
        milestone: "Brief Accepted",
        detail: "Brand kit, product photos, and Figma notes confirmed in chat.",
      },
      {
        hour: "14h",
        milestone: "Core Build",
        detail: "Next.js sections, bundle toggle, and responsive layout built.",
      },
      {
        hour: "28h",
        milestone: "Staging & QA",
        detail: "Lighthouse speed pass + mobile Safari testing completed.",
      },
      {
        hour: "36h",
        milestone: "Shipped",
        detail: "Live staging URL, Git repo, and pre-recorded Loom delivered.",
      },
    ],
    previewMock: {
      badge: "Vercel Staging • Live Build",
      headline: "GlowLab Serum Launch Page + Instant WhatsApp Checkout",
      metrics: [
        { label: "Mobile LCP", value: "1.1s" },
        { label: "Checkout Flow", value: "1 Tap" },
        { label: "Turnaround", value: "36 hrs" },
      ],
      flowSteps: [
        "Hero + Bundle Selector",
        "Pre-filled WhatsApp Order",
        "Google Sheets Lead Log",
      ],
    },
    accent: "cyan",
  },
  {
    id: "proof-saas",
    filterKey: "ui",
    planId: "sprint",
    showInProofGrid: true,
    categoryLabel: "UI & Frontend Sprints",
    title: "B2B SaaS Onboarding & Dashboard Fix",
    turnaround: "44h",
    beforeMetric: "34% step-2 drop-off",
    afterMetric: "Inline validation + responsive grid",
    problemSolved:
      "High step-2 signup friction and broken data tables on tablet viewports.",
    outputShipped:
      "Responsive Tailwind UI refactor, inline step-2 validation, and clean GitHub PR.",
    previewNote: "Example Sprint • GitHub PR",
    demoUrl: "#", // <-- Replace with live staging PR / preview URL
    walkthroughUrl: "#", // <-- Replace with pre-recorded Loom walkthrough URL
    demoLabel: "Preview Scope",
    scopeBoundary:
      "Covers 1 scoped frontend/UI module PR; backend database migrations or multi-week rewrites split into milestones.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    scopeHighlights: [
      "Rebuilt 4 dense tables with responsive mobile card fallbacks",
      "Added inline field validation and loading states on onboarding step 2",
      "Shipped as a clean PR with reusable Tailwind component tokens",
    ],
    timelineBreakdown: [
      {
        hour: "00h",
        milestone: "Repo Access",
        detail: "Cloned repo and reproduced tablet overflow & step-2 errors.",
      },
      {
        hour: "18h",
        milestone: "Component Refactor",
        detail: "Replaced legacy table grid & wired inline form schema.",
      },
      {
        hour: "36h",
        milestone: "Cross-Viewport QA",
        detail: "Verified 375px, 768px, and 1440px breakpoints + keyboard nav.",
      },
      {
        hour: "44h",
        milestone: "PR Ready",
        detail: "Opened clean PR #142 with staging preview link.",
      },
    ],
    previewMock: {
      badge: "GitHub PR #142 • Staging Verified",
      headline: "SaaS Analytics Workspace & 2-Step Onboarding Flow",
      metrics: [
        { label: "Viewports", value: "375–1440px" },
        { label: "Components", value: "12 Typed" },
        { label: "Turnaround", value: "44 hrs" },
      ],
      flowSteps: [
        "Inline Step-2 Validation",
        "Responsive Metric Cards",
        "Clean GitHub PR",
      ],
    },
    accent: "violet",
  },
  {
    id: "proof-bot",
    filterKey: "automation",
    planId: "sprint",
    showInProofGrid: true,
    categoryLabel: "AI & Workflow Automations",
    title: "WhatsApp + AI Lead Triage Pipeline",
    turnaround: "28h",
    beforeMetric: "90m/day manual sorting",
    afterMetric: "<1.8s AI sync to Notion",
    problemSolved:
      "Founder spent 90 mins/day manually copy-pasting inbound DM leads into sheets.",
    outputShipped:
      "Automated WhatsApp webhook + AI lead scorer syncing qualified leads to Notion & Slack.",
    previewNote: "Example Sprint • Live Webhook",
    demoUrl: "#", // <-- Replace with Loom / workflow diagram URL
    walkthroughUrl: "#", // <-- Replace with pre-recorded Loom walkthrough URL
    demoLabel: "Preview Scope",
    scopeBoundary:
      "Covers 1 end-to-end automation pipeline + runbook; custom enterprise ERP integrations excluded.",
    stack: ["Node.js Webhook", "LLM Classifier", "Notion & Slack API"],
    scopeHighlights: [
      "Captures name, budget & use-case automatically from inbound DMs",
      "Scores intent with AI and triggers instant Slack alerts for hot leads",
      "Includes error retry guardrails and concise setup runbook",
    ],
    timelineBreakdown: [
      {
        hour: "00h",
        milestone: "Webhook Spec",
        detail: "Mapped WhatsApp trigger payload and Notion database fields.",
      },
      {
        hour: "10h",
        milestone: "AI Classifier",
        detail: "Built structured JSON extraction + intent scoring prompt.",
      },
      {
        hour: "22h",
        milestone: "Sync & Alerts",
        detail: "Connected Notion upsert + Slack notification blocks.",
      },
      {
        hour: "28h",
        milestone: "Live Deploy",
        detail: "Tested end-to-end with sample payloads and handed over docs.",
      },
    ],
    previewMock: {
      badge: "Webhook Active • Automated Ops",
      headline: "Inbound DM → AI Intent Score → Notion & Slack Alert",
      metrics: [
        { label: "Latency", value: "< 1.8s" },
        { label: "Time Saved", value: "90m / day" },
        { label: "Turnaround", value: "28 hrs" },
      ],
      flowSteps: [
        "WhatsApp DM Trigger",
        "LLM Budget & Intent Tag",
        "Notion + Slack Sync",
      ],
    },
    accent: "amber",
  },
  {
    id: "proof-retainer",
    filterKey: "web",
    planId: "retainer",
    showInProofGrid: false,
    categoryLabel: "Monthly Build Queue",
    title: "Async Growth Retainer Pass",
    turnaround: "Avg. 48h/task",
    beforeMetric: "2–4 wk agency delays",
    afterMetric: "1 task shipped every ~48h",
    problemSolved:
      "Founders losing momentum waiting weeks on freelancers or sitting through status calls.",
    outputShipped:
      "Continuous Next.js landing pages, product UI upgrades & workflow automations from one queue.",
    previewNote: "Monthly Pass • Pause Anytime",
    demoUrl: "#",
    walkthroughUrl: "#",
    demoLabel: "Preview Pass",
    scopeBoundary:
      "1 active task at a time; tasks exceeding 48h split cleanly into sequential milestones.",
    stack: ["Next.js / React", "Tailwind CSS", "AI & Webhooks"],
    scopeHighlights: [
      "Unlimited backlog queue (1 active task worked at a time)",
      "Dedicated WhatsApp or Slack channel directly with Atharva",
      "Fast revisions in active task scope • Pause or cancel anytime",
    ],
    timelineBreakdown: [
      {
        hour: "Day 01",
        milestone: "Backlog Kickoff",
        detail: "Share your top 3 priorities in WhatsApp or Slack.",
      },
      {
        hour: "48h",
        milestone: "Task #1 Shipped",
        detail: "First live PR or staging build delivered + async walkthrough.",
      },
      {
        hour: "Ongoing",
        milestone: "Continuous Queue",
        detail: "Next task starts automatically as soon as you sign off.",
      },
    ],
    previewMock: {
      badge: "Monthly Retainer • Continuous Shipping",
      headline: "Always-On Tech & Web Execution Without Full-Time Overhead",
      metrics: [
        { label: "Active Queue", value: "1 Task" },
        { label: "Avg. Ship", value: "~48 hrs" },
        { label: "Meetings", value: "0 Calls" },
      ],
      flowSteps: [
        "Drop Backlog in Chat",
        "48h Milestone Delivery",
        "Approve & Pull Next",
      ],
    },
    accent: "emerald",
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
  colorClass: string;
}

export function getStatsMetrics(currency: Currency): MetricItem[] {
  return [
    {
      value: "48h",
      numericTarget: 48,
      suffix: "h",
      label: "Avg. Delivery",
      colorClass: "text-cyan-300",
    },
    {
      value: "0",
      numericTarget: 0,
      suffix: "",
      label: "Sales Calls",
      colorClass: "text-amber-200",
    },
    {
      value: currency === "INR" ? "₹7,999" : "$149",
      label:
        currency === "INR"
          ? "Starting Sprint (INR)"
          : "Starting Sprint (USD)",
      colorClass: "text-white",
    },
    {
      value: "100%",
      numericTarget: 100,
      suffix: "%",
      label: "Async Chat & Loom",
      colorClass: "text-emerald-300",
    },
  ];
}

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Drop Brief in Chat",
    description:
      "Send text bullets, Figma links, voice notes, or a short screen recording on WhatsApp, Slack, or Linear.",
    badgeClass:
      "bg-gradient-to-br from-cyan-400 to-blue-600 text-white border border-cyan-300/45 shadow-[0_8px_24px_-4px_rgba(34,211,238,0.45)]",
  },
  {
    step: "02",
    title: "Built Directly by Atharva",
    description:
      "No agency handoffs—your build runs across IST, EU & US hours with concise text updates and pre-recorded walkthroughs.",
    badgeClass:
      "bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white border border-violet-300/45 shadow-[0_8px_24px_-4px_rgba(167,139,250,0.45)]",
  },
  {
    step: "03",
    title: "Review & Sign Off",
    description:
      "Test your live staging URL or pull request and request fast revisions within scope until ready to launch.",
    badgeClass:
      "bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 border border-amber-200/60 shadow-[0_8px_24px_-4px_rgba(251,191,36,0.45)]",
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
      shipChat: "Drop a 2-min text, voice note, or screen recording in chat",
    },
    {
      dimension: "Pricing",
      oldWay: "Hourly billing surprises & vague retainer estimates",
      shipChat:
        currency === "INR"
          ? "Fixed upfront pricing in INR (₹7,999 sprint / ₹24,999 mo)"
          : "Fixed upfront pricing in USD ($149 sprint / $499 mo)",
    },
    {
      dimension: "Ownership & Speed",
      oldWay: "Account manager handoffs & 2–4 week delays",
      shipChat: "Direct build execution on a 48-hour shipping cadence",
    },
    {
      dimension: "Updates",
      oldWay: "Chasing status updates or sitting in weekly syncs",
      shipChat: "Live staging links, clean PRs & short recorded walkthroughs",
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
      "1 focused deliverable shipped in 48 hours",
      "Up to 2 rounds of async revisions included",
      "Full Next.js / React source code handover",
      "WhatsApp, Slack, or email brief — zero meetings",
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
      "Fast revisions within active task scope (48h clock resets on major scope changes)",
      "Dedicated WhatsApp / Slack build channel",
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

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I share requirements without Zoom calls?",
    answer:
      "Send whatever takes 2 minutes: bullet points, docs, Figma links, screenshots, voice notes, or a pre-recorded Loom screen walkthrough via WhatsApp, Slack, or email. Any walkthrough we send back is also pre-recorded—never a live call.",
  },
  {
    question:
      "What happens if a task exceeds 48h or scope changes mid-sprint?",
    answer:
      "If a task exceeds 48 hours or scope expands mid-sprint, we pause and split it into clear 48-hour milestones (or re-scope before building)—never silently stretching the SLA or surprising you.",
  },
  {
    question: "How do payments work?",
    answer:
      "100% upfront for single 48h sprints, or upfront monthly billing for retainers. India (INR): UPI, NEFT/bank transfer, or Razorpay (₹7,999 sprint / ₹24,999/mo retainer). International (USD): Stripe, Wise, or international invoice ($149 sprint / $499/mo retainer). Active task scope is locked once started, with no refunds once build work begins—pause or cancel anytime for future retainer cycles.",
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

export function buildFourLineBrief(params: {
  currency: Currency;
  plan?: PlanId;
  taskLabel?: string;
  reference?: string;
  name?: string;
  contact?: string;
}): string {
  const selectedPlan =
    PRICING_PLANS.find((p) => p.id === (params.plan ?? "sprint")) ??
    PRICING_PLANS[0];
  const cadenceSuffix = selectedPlan.id === "retainer" ? "/mo" : "";
  const budgetText = `${selectedPlan.price[params.currency]}${cadenceSuffix} ${params.currency} (${selectedPlan.name})`;

  const lines = [
    `Goal: ${params.taskLabel?.trim() || "48h Web / UI / Automation Sprint"}`,
    "Deadline: 48h sprint",
    `Reference: ${params.reference?.trim() || "[Figma / Loom / URL / brief notes]"}`,
    `Budget / Currency: ${budgetText}`,
  ];

  if (params.name?.trim() || params.contact?.trim()) {
    lines.push(
      `From: ${[params.name?.trim(), params.contact?.trim()].filter(Boolean).join(" • ")}`
    );
  }

  return lines.join("\n");
}

export function buildWhatsAppBriefUrl(params: {
  currency: Currency;
  plan?: PlanId;
  taskLabel?: string;
  brief?: string;
  name?: string;
  contact?: string;
}): string {
  const briefBody = buildFourLineBrief({
    currency: params.currency,
    plan: params.plan,
    taskLabel: params.taskLabel,
    reference: params.brief,
    name: params.name,
    contact: params.contact,
  });

  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    `Hi Atharva (ShipChat)! Dropping a 4-line brief:\n\n${briefBody}`
  )}`;
}
