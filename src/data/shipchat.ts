export type Currency = "INR" | "USD";

export type TaskCategoryId = "web" | "ui" | "automation";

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

export interface DeliverableExample {
  title: string;
  description: string;
  turnaround: string;
  output: string;
}

export interface CategoryTheme {
  accentText: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  cardHoverBorder: string;
  glowGradient: string;
  tabGradient: string;
  ctaClass: string;
}

export interface DeliverableTab {
  id: TaskCategoryId;
  tabLabel: string;
  headline: string;
  summary: string;
  theme: CategoryTheme;
  examples: DeliverableExample[];
}

export const DELIVERABLE_TABS: DeliverableTab[] = [
  {
    id: "web",
    tabLabel: "Landing Pages & Web",
    headline: "High-Converting Web & Landing Pages",
    summary:
      "Fast, responsive, conversion-engineered web builds shipped in Next.js/React with clean source code and zero agency bloat.",
    theme: {
      accentText: "text-cyan-400",
      badgeBg: "bg-cyan-500/15",
      badgeBorder: "border-cyan-400/35",
      badgeText: "text-cyan-300",
      cardHoverBorder: "hover:border-cyan-400/45",
      glowGradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
      tabGradient: "from-cyan-500/25 via-sky-500/20 to-blue-500/25 border-cyan-400/40",
      ctaClass:
        "border-cyan-400/40 bg-cyan-500/15 text-cyan-300 hover:bg-cyan-500/25",
    },
    examples: [
      {
        title: "Next.js / React Marketing & Launch Sites",
        description:
          "Full single-page or multi-section product launch site with animated UI, interactive pricing toggles, and Vercel-ready deployment.",
        turnaround: "48 hrs",
        output: "Live staging URL + Git repo",
      },
      {
        title: "SaaS Waitlist & Lead-Capture Funnels",
        description:
          "High-trust hero, interactive product preview, email/WhatsApp lead capture wired to Resend, Supabase, or Airtable.",
        turnaround: "24–36 hrs",
        output: "Production deploy + form webhook",
      },
      {
        title: "Portfolio, Studio & D2C Brand Pages",
        description:
          "Editorial layouts, custom interactive showcases, and clear product storytelling built to convert cold traffic.",
        turnaround: "48 hrs",
        output: "Responsive site + clean Tailwind code",
      },
      {
        title: "Speed & Mobile Responsiveness Overhaul",
        description:
          "Fix broken mobile layouts, eliminate Core Web Vitals bottlenecks, compress assets, and tighten typography across breakpoints.",
        turnaround: "24–48 hrs",
        output: "PR with Lighthouse & mobile fixes",
      },
    ],
  },
  {
    id: "ui",
    tabLabel: "UI & Frontend Fixes",
    headline: "Product UI & Frontend Sprints",
    summary:
      "Targeted frontend engineering for SaaS teams and solo founders who need crisp UI polish without pulling core devs off backend work.",
    theme: {
      accentText: "text-violet-400",
      badgeBg: "bg-violet-500/15",
      badgeBorder: "border-violet-400/35",
      badgeText: "text-violet-300",
      cardHoverBorder: "hover:border-fuchsia-400/45",
      glowGradient: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
      tabGradient:
        "from-violet-500/25 via-purple-500/20 to-fuchsia-500/25 border-violet-400/40",
      ctaClass:
        "border-violet-400/40 bg-violet-500/15 text-violet-300 hover:bg-violet-500/25",
    },
    examples: [
      {
        title: "Dashboard Redesigns & Data Views",
        description:
          "Upgrade cluttered internal tables, analytics cards, filters, and empty states into a sharp, cohesive product interface.",
        turnaround: "48 hrs",
        output: "Typed React components + PR",
      },
      {
        title: "Reusable Component Libraries",
        description:
          "Standardize modals, drawers, command bars, form controls, and tokens in Tailwind CSS so your app feels unified.",
        turnaround: "48 hrs",
        output: "Modular UI kit in your codebase",
      },
      {
        title: "Checkout, Pricing & Onboarding Flows",
        description:
          "Eliminate drop-offs with multi-step onboarding, interactive plan selectors, validation states, and Stripe/Razorpay UI wiring.",
        turnaround: "48 hrs",
        output: "Tested flow + edge-case states",
      },
      {
        title: "API Integrations & Responsive Bug Fixes",
        description:
          "Connect REST/GraphQL endpoints cleanly, resolve hydration/state bugs, and squash CSS layout shifts across Safari/Chrome/mobile.",
        turnaround: "24–48 hrs",
        output: "Clean commit / PR ready to merge",
      },
    ],
  },
  {
    id: "automation",
    tabLabel: "AI & Workflow Automation",
    headline: "AI & Business Automations",
    summary:
      "Stop copy-pasting leads and manually updating spreadsheets. We wire reliable bots, webhooks, and custom internal micro-tools.",
    theme: {
      accentText: "text-emerald-400",
      badgeBg: "bg-emerald-500/15",
      badgeBorder: "border-emerald-400/35",
      badgeText: "text-emerald-300",
      cardHoverBorder: "hover:border-amber-400/45",
      glowGradient: "from-emerald-500/20 via-amber-500/10 to-transparent",
      tabGradient:
        "from-emerald-500/25 via-teal-500/20 to-amber-500/20 border-emerald-400/40",
      ctaClass:
        "border-emerald-400/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25",
    },
    examples: [
      {
        title: "WhatsApp & Instagram Lead Capture Bots",
        description:
          "Qualify inbound DMs/WhatsApp inquiries automatically, collect brief details, and push structured leads straight to your CRM or Slack.",
        turnaround: "48 hrs",
        output: "Live bot flow + webhook logs",
      },
      {
        title: "CRM-to-Sheets & Notion Pipelines",
        description:
          "Sync Stripe/Razorpay payments, Tally/Typeform submissions, and booking events into Google Sheets, Notion, or HubSpot in real time.",
        turnaround: "24–36 hrs",
        output: "Automated sync + error alerts",
      },
      {
        title: "Custom Internal Micro-Tools",
        description:
          "Lightweight admin panels, quote calculators, invoice generators, or AI-assisted brief summarizers tailored to your ops.",
        turnaround: "48 hrs",
        output: "Deployed web tool + auth",
      },
      {
        title: "Webhook & AI Triage Automations",
        description:
          "Route support tickets, enrich inbound signups with LLM classification, and trigger instant Slack/WhatsApp notifications.",
        turnaround: "24–48 hrs",
        output: "End-to-end tested pipeline",
      },
    ],
  },
];

export interface ShippedMarqueeItem {
  label: string;
  status: string;
  tone: "cyan" | "violet" | "emerald" | "magenta" | "amber";
}

export const SHIPPED_MARQUEE_ITEMS: ShippedMarqueeItem[] = [
  { label: "48h Landing Page", status: "Shipped", tone: "cyan" },
  { label: "WhatsApp Lead Bot", status: "Live", tone: "emerald" },
  { label: "React UI Polish", status: "Done", tone: "violet" },
  { label: "Async Loom + PR", status: "Zero Calls", tone: "magenta" },
  { label: "Razorpay + Stripe Flow", status: "Shipped", tone: "amber" },
  { label: "Next.js Speed Overhaul", status: "36h Build", tone: "cyan" },
  { label: "CRM → Notion Pipeline", status: "Live", tone: "emerald" },
  { label: "SaaS Dashboard Refresh", status: "44h Shipped", tone: "violet" },
];

export interface HeroShowcaseScenario {
  id: string;
  label: string;
  channel: string;
  briefTime: string;
  founderBrief: string;
  shipTime: string;
  shipUpdate: string;
  durationBadge: string;
  accent: "cyan" | "violet" | "emerald";
}

export const HERO_SHOWCASE_SCENARIOS: HeroShowcaseScenario[] = [
  {
    id: "web",
    label: "Launch Site",
    channel: "WhatsApp • Web Sprint",
    briefTime: "Mon 10:15 AM IST",
    founderBrief:
      "Need a high-converting Next.js launch page with INR/USD pricing toggle + WhatsApp lead intake before Thursday.",
    shipTime: "Tue 06:40 PM IST",
    shipUpdate:
      "Staging URL live, responsive mobile polish complete, and Loom walkthrough attached. Ready for your async sign-off.",
    durationBadge: "Shipped in 32h 25m",
    accent: "cyan",
  },
  {
    id: "ui",
    label: "SaaS UI",
    channel: "Slack • Frontend Sprint",
    briefTime: "Wed 09:05 AM EST",
    founderBrief:
      "Our analytics dashboard feels cramped on mobile and our checkout flow drops 30% on step 2. Figma notes attached.",
    shipTime: "Thu 04:20 PM EST",
    shipUpdate:
      "Merged PR #142 with responsive grid cards, clean step-2 validation, and Tailwind component tokens.",
    durationBadge: "Shipped in 31h 15m",
    accent: "violet",
  },
  {
    id: "automation",
    label: "AI Bot",
    channel: "Linear • Automation",
    briefTime: "Fri 11:30 AM GMT",
    founderBrief:
      "Auto-qualify Instagram + WhatsApp DMs, classify intent with AI, and log hot leads into Notion + Slack.",
    shipTime: "Sat 03:10 PM GMT",
    shipUpdate:
      "Webhook pipeline live with retry alerts, AI lead scoring active, and Notion database sync tested.",
    durationBadge: "Shipped in 27h 40m",
    accent: "emerald",
  },
];

export interface ComparisonRow {
  dimension: string;
  oldWay: string;
  shipChat: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "Kickoff & Specs",
    oldWay: "Endless 45-min discovery calls & vague proposals",
    shipChat: "Drop a 2-min text, voice note, or Loom in chat",
  },
  {
    dimension: "Pricing Model",
    oldWay: "Hourly billing surprises & scope creep markups",
    shipChat: "Fixed flat rate in ₹ or $ upfront — zero surprises",
  },
  {
    dimension: "Delivery Speed",
    oldWay: "3-week timelines for simple pages or UI tweaks",
    shipChat: "48-hour shipping cadence on scoped deliverables",
  },
  {
    dimension: "Communication",
    oldWay: "Chasing account managers for status updates",
    shipChat: "Daily async Loom/text updates + live staging links",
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
      "Single landing page, urgent UI overhaul, or one complete automation workflow.",
    features: [
      "1 focused deliverable",
      "48-hour turnaround",
      "2 rounds of async revisions",
      "Full source code handover",
    ],
    ctaLabel: "Claim a 48-Hr Sprint",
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
      "Startups & brands needing continuous shipping without hiring full-time.",
    features: [
      "Unlimited task queue (1 active task at a time)",
      "Average 48-hour delivery per task",
      "Unlimited async revisions",
      "Dedicated WhatsApp/Slack channel",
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
      "Calls eat up hours of calendar time on both sides and still end up needing written follow-ups. Written briefs, screenshots, voice notes, and short Looms keep requirements crystal clear, searchable, and immediately actionable so we can spend 100% of our time building.",
  },
  {
    question: "How do I communicate my requirements?",
    answer:
      "Whatever takes you the least effort: text bullet points, Figma links, annotated screenshots, voice notes, or a 2-minute Loom screen recording sent via WhatsApp, Slack, or your Trello/Linear board.",
  },
  {
    question: "What if a task is bigger than 48 hours?",
    answer:
      "We break larger builds into clear 48-hour milestones before starting. Instead of disappearing for three weeks, we ship working, reviewable progress to your staging URL or repo every 2 days.",
  },
  {
    question: "How do payments work for Indian vs. International clients?",
    answer:
      "Indian founders can pay seamlessly in INR via UPI, bank transfer (NEFT/IMPS), or Razorpay. International clients in the US, UK, EU, and elsewhere pay in USD via Stripe, Wise, or PayPal.",
  },
  {
    question: "What if I'm not happy with the first draft?",
    answer:
      "Drop your feedback in chat (or mark up a screenshot / Loom), and we iterate asynchronously until you approve. Rapid Sprints include 2 revision rounds; Monthly Retainers include unlimited async revisions.",
  },
];
