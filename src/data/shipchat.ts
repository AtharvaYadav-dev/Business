export type Currency = "INR" | "USD";

export type TaskCategoryId = "web" | "ui" | "automation";

export type ServiceFilterId = "all" | TaskCategoryId;

export type PlanId = "sprint" | "retainer";

/**
 * ============================================================================
 * CONTACT & WHATSAPP CONFIGURATION — SWAP IN 5 SECONDS
 * Format for WHATSAPP_NUMBER: "91XXXXXXXXXX" (country code + digits, no '+' or spaces)
 * Update WHATSAPP_NUMBER and CONTACT_EMAIL below to route all CTAs & modal submissions.
 * ============================================================================
 */
export const WHATSAPP_NUMBER = "919326392373"; // Placeholder format: "91XXXXXXXXXX"
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const CONTACT_EMAIL = "atharva9131@gmail.com"; // Placeholder format: "you@domain.com"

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
      "Onboarding, pricing & Stripe/Razorpay UI",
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
      "Unlimited async task queue with 48h average turnaround & zero monthly calls.",
    turnaroundTag: "48h",
    cursorText: "Start Chat",
    accent: "emerald",
    deliverables: [
      "Unlimited queue (1 active task at a time)",
      "Dedicated WhatsApp / Slack build channel",
      "Unlimited async revisions • Pause anytime",
    ],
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

export const STATS_METRICS: MetricItem[] = [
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
    value: "₹ / $",
    label: "Global Pricing",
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

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Drop Brief in Chat",
    description:
      "Send a short text, voice note, Figma link, or Loom on WhatsApp, Slack, or Linear. Zero discovery calls.",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    step: "02",
    title: "We Build & Ship",
    description:
      "Our engineers build asynchronously across IST, EU & US hours with daily text/Loom progress updates.",
    gradient: "from-violet-400 to-fuchsia-400",
  },
  {
    step: "03",
    title: "Review & Iterate in 48h",
    description:
      "Test your live staging URL or pull request within 48 hours and request unlimited async tweaks until signed off.",
    gradient: "from-amber-300 to-orange-400",
  },
];

export interface ComparisonRow {
  dimension: string;
  oldWay: string;
  shipChat: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "Kickoff & Brief",
    oldWay: "Endless 45-min Zoom discovery calls & proposal delays",
    shipChat: "Drop a 2-min text, voice note, or Loom in chat",
  },
  {
    dimension: "Pricing",
    oldWay: "Hourly billing surprises & vague retainer estimates",
    shipChat: "Fixed flat pricing in ₹ INR or $ USD upfront",
  },
  {
    dimension: "Speed",
    oldWay: "2–4 week timelines for landing pages or UI fixes",
    shipChat: "48-hour shipping cadence on scoped tasks",
  },
  {
    dimension: "Updates",
    oldWay: "Chasing account managers for status updates",
    shipChat: "Live staging links, clean PRs & async Loom walkthroughs",
  },
];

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
      "2 rounds of async revisions",
      "Full Next.js / React source code handover",
      "Zero meetings — WhatsApp, Slack, or email brief",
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
      "Unlimited task queue (1 active task at a time)",
      "Average 48-hour delivery per task",
      "Unlimited async revisions",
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
    question: "Why don't you do Zoom or discovery calls?",
    answer:
      "Calls consume hours of calendar time and still need written follow-ups. Written briefs, screenshots, voice notes, and short Looms keep specs crystal clear and immediately actionable so we spend 100% of our time shipping.",
  },
  {
    question: "How do I communicate my requirements?",
    answer:
      "Send whatever is fastest for you: bullet points, Figma links, annotated screenshots, voice notes, or a 2-minute Loom via WhatsApp, Slack, or Trello/Linear.",
  },
  {
    question: "What if a task is bigger than 48 hours?",
    answer:
      "We break larger projects into clear 48-hour milestones before starting. You receive working, reviewable progress on a staging link or repo every 2 days.",
  },
  {
    question: "How do payments work for Indian vs. International clients?",
    answer:
      "Indian founders pay in INR via UPI, NEFT/IMPS, or Razorpay. International clients across the US, UK, and EU pay in USD via Stripe, Wise, or PayPal.",
  },
  {
    question: "What is excluded from 48-hour sprints?",
    answer:
      "To keep turnaround fast, we exclude multi-month backend ERP architectures, native iOS/Android App Store deployments, and live phone or video support.",
  },
];
