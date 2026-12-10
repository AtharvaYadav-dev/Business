export type Currency = "INR" | "USD";

export type TaskCategoryId = "web" | "ui" | "automation";

export type PlanId = "sprint" | "retainer";

/**
 * ============================================================================
 * CONTACT & WHATSAPP CONFIGURATION — SWAP IN 5 SECONDS
 * Update WHATSAPP_NUMBER (country code + digits, no '+' or spaces) and
 * CONTACT_EMAIL below to route all CTAs & modal submissions to your inbox.
 * ============================================================================
 */
export const WHATSAPP_NUMBER = "919326392373"; // India (+91) 9326392373
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`; // https://wa.me/919326392373
export const CONTACT_EMAIL = "atharva9131@gmail.com";

export interface DeliverableExample {
  title: string;
  description: string;
  turnaround: string;
  output: string;
}

export interface DeliverableTab {
  id: TaskCategoryId;
  tabLabel: string;
  headline: string;
  summary: string;
  examples: DeliverableExample[];
}

export const DELIVERABLE_TABS: DeliverableTab[] = [
  {
    id: "web",
    tabLabel: "Landing Pages & Web",
    headline: "High-Converting Web & Landing Pages",
    summary:
      "Fast, responsive, conversion-engineered web builds shipped in Next.js/React with clean source code and zero agency bloat.",
    examples: [
      {
        title: "Next.js / React Marketing & Launch Sites",
        description:
          "Full single-page or multi-section product launch site with crisp dark/light UI, interactive pricing toggles, and Vercel-ready deployment.",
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
