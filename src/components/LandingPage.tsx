"use client";

import React, { useState } from "react";
import {
  COMPARISON_ROWS,
  CONTACT_EMAIL,
  Currency,
  PlanId,
  PRICING_PLANS,
  TaskCategoryId,
  WHATSAPP_BASE_URL,
} from "@/data/shipchat";
import { AsyncStartModal } from "./AsyncStartModal";
import { CurrencyToggle } from "./CurrencyToggle";
import { DeliverableTabs } from "./DeliverableTabs";
import { FaqAccordion } from "./FaqAccordion";
import {
  ArrowRightIcon,
  BoltIcon,
  ChatBubbleIcon,
  CheckIcon,
  ShipChatLogo,
  XIcon,
} from "./Icons";

const TRUST_BADGES = [
  "100% Async (No Calls)",
  "48-Hr Turnaround",
  "Fixed Upfront Pricing",
  "Pause or Cancel Anytime",
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "Step 01",
    title: "Pick a Sprint or Monthly Pass",
    description:
      "Choose fixed-scope delivery with transparent INR/USD pricing. No proposals or negotiation back-and-forth.",
  },
  {
    step: "Step 02",
    title: "Drop Your Brief in Chat",
    description:
      "Share a voice note, Loom video, Figma link, or rough bullet points on WhatsApp, Slack, or your dedicated board.",
  },
  {
    step: "Step 03",
    title: "Review Shipped Work in 48 Hours",
    description:
      "Get a live staging link or pull request within 48 hours. Request unlimited async revisions until it is right.",
  },
];

export function LandingPage() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPlan, setModalPlan] = useState<PlanId>("sprint");
  const [modalTaskType, setModalTaskType] = useState<TaskCategoryId>("web");
  const [modalBrief, setModalBrief] = useState("");

  const openModal = (options?: {
    plan?: PlanId;
    taskType?: TaskCategoryId;
    brief?: string;
  }) => {
    setModalPlan(options?.plan ?? "sprint");
    setModalTaskType(options?.taskType ?? "web");
    setModalBrief(options?.brief ?? "");
    setModalOpen(true);
  };

  const sprintPrice = PRICING_PLANS[0].price[currency];
  const retainerPrice = PRICING_PLANS[1].price[currency];

  return (
    <div className="min-h-screen bg-bg-primary text-zinc-50 selection:bg-emerald-500/25">
      {/* Subtle top ambient radial */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.09),transparent_65%)]"
      />

      {/* 1. Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-border-subtle/80 bg-bg-primary/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 h-16">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-zinc-50"
          >
            <ShipChatLogo className="w-7 h-7" />
            <span className="text-lg">ShipChat</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm text-zinc-400"
          >
            <a
              href="#how-it-works"
              className="hover:text-zinc-100 transition-colors"
            >
              How it works
            </a>
            <a
              href="#what-we-ship"
              className="hover:text-zinc-100 transition-colors"
            >
              What we ship
            </a>
            <a
              href="#pricing"
              className="hover:text-zinc-100 transition-colors"
            >
              Pricing
            </a>
            <a href="#faq" className="hover:text-zinc-100 transition-colors">
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={() => openModal()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs sm:text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors"
          >
            <span>Start via Chat</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </header>

      <main className="relative">
        {/* 2. Hero Section */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="flex flex-col items-start">
            {/* Top Status Pill + Currency Toggle Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 w-full mb-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-mono text-emerald-300">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"
                />
                <span>2 async slots open for this week</span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="hidden sm:inline font-mono text-xs text-zinc-500">
                  Pricing region:
                </span>
                <CurrencyToggle
                  currency={currency}
                  onChange={setCurrency}
                  size="sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
              {/* Left Hero Copy */}
              <div className="lg:col-span-7">
                <p className="font-mono text-xs sm:text-sm text-emerald-400 mb-3 tracking-wide">
                  Skip the Zoom calls. Drop a chat, get shipped work in 48
                  hours.
                </p>

                <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-semibold tracking-tight text-zinc-50 leading-[1.08]">
                  Your async tech &amp; web partner. Zero meetings. 48-hour
                  delivery.
                </h1>

                <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
                  Stop explaining your project on 45-minute Zoom calls. Send
                  your requirements on WhatsApp, Slack, or Trello—we build and
                  ship production-ready landing pages, UI fixes, and automations
                  while you sleep.
                </p>

                {/* Primary + Secondary CTAs */}
                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openModal({ plan: "sprint" })}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors shadow-[0_0_24px_rgba(16,185,129,0.22)]"
                  >
                    <ChatBubbleIcon className="w-4 h-4" />
                    <span>Start a Sprint in Chat</span>
                  </button>

                  <a
                    href="#what-we-ship"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-bg-elevated px-6 py-3.5 text-sm sm:text-base font-medium text-zinc-200 hover:border-zinc-700 hover:bg-zinc-900 transition-colors"
                  >
                    <span>See What We Ship</span>
                    <ArrowRightIcon className="w-4 h-4 text-zinc-400" />
                  </a>
                </div>

                {/* Live Pricing Teaser synced to Currency Toggle */}
                <p className="mt-4 font-mono text-xs text-zinc-500">
                  Sprints from{" "}
                  <span className="text-zinc-200 font-medium tabular-nums">
                    {sprintPrice}
                  </span>{" "}
                  one-time • Monthly pass{" "}
                  <span className="text-zinc-200 font-medium tabular-nums">
                    {retainerPrice}/mo
                  </span>
                </p>
              </div>

              {/* Right Hero Async Feed Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-border-subtle bg-bg-elevated p-5 shadow-2xl">
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-border-subtle">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      <span className="font-mono text-xs text-zinc-300">
                        async-sprint-channel
                      </span>
                    </div>
                    <span className="rounded-md border border-zinc-800 bg-bg-primary px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                      NO ZOOM LINK
                    </span>
                  </div>

                  <div className="space-y-3.5 text-xs sm:text-sm">
                    <div className="rounded-xl border border-zinc-800/90 bg-bg-primary/90 p-3.5">
                      <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500 mb-1.5">
                        <span className="text-zinc-300">Founder (WhatsApp)</span>
                        <span>Mon 10:15 AM</span>
                      </div>
                      <p className="text-zinc-300 leading-relaxed">
                        &ldquo;Need a dark-mode Next.js launch page + pricing
                        toggle + WhatsApp lead form before Thursday.&rdquo;
                      </p>
                    </div>

                    <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5">
                      <div className="flex items-center justify-between font-mono text-[11px] text-emerald-400 mb-1.5">
                        <span className="inline-flex items-center gap-1.5">
                          <BoltIcon className="w-3.5 h-3.5" />
                          ShipChat Update
                        </span>
                        <span>Tue 06:40 PM</span>
                      </div>
                      <p className="text-zinc-200 leading-relaxed">
                        Staging link live + mobile audit done. Loom walkthrough
                        attached—ready for your async feedback.
                      </p>
                      <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                        <CheckIcon className="w-3 h-3" />
                        <span>Shipped in 32h 25m</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Strip (4 Badges) */}
            <div className="mt-10 w-full grid grid-cols-2 lg:grid-cols-4 gap-3 pt-8 border-t border-border-subtle/80">
              {TRUST_BADGES.map((badge) => (
                <div
                  key={badge}
                  className="flex items-center gap-2.5 rounded-xl border border-border-subtle/80 bg-bg-elevated/60 px-3.5 py-2.5 text-xs sm:text-sm text-zinc-200"
                >
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <CheckIcon className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-medium">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Comparison Table ("Old Agency Way vs. ShipChat") */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20 border-t border-border-subtle/60">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-2">
              Why Async Wins
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
              Old Agency Way vs. ShipChat
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400">
              Traditional freelancers and agencies optimize for billable hours
              and status meetings. We optimize for shipped commits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Old Agency Way Card */}
            <div className="rounded-2xl border border-border-subtle bg-bg-elevated/50 p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-border-subtle">
                <h3 className="text-lg font-semibold text-zinc-300">
                  Traditional Freelancers &amp; Agencies
                </h3>
                <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-500">
                  Slow &amp; Call-Heavy
                </span>
              </div>
              <ul className="space-y-4">
                {COMPARISON_ROWS.map((row) => (
                  <li key={row.dimension} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                      <XIcon className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        {row.dimension}
                      </p>
                      <p className="text-sm text-zinc-400 mt-0.5">
                        {row.oldWay}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* ShipChat Card */}
            <div className="rounded-2xl border border-emerald-500/35 bg-bg-elevated p-6 sm:p-7 shadow-[0_0_32px_rgba(16,185,129,0.06)]">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-800">
                <h3 className="text-lg font-semibold text-zinc-50">
                  ShipChat Studio
                </h3>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
                  48-Hr Cadence
                </span>
              </div>
              <ul className="space-y-4">
                {COMPARISON_ROWS.map((row) => (
                  <li key={row.dimension} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                      <CheckIcon className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400/80">
                        {row.dimension}
                      </p>
                      <p className="text-sm text-zinc-100 mt-0.5">
                        {row.shipChat}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. How It Works (3-Step Horizontal Cards) */}
        <section
          id="how-it-works"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20 border-t border-border-subtle/60"
        >
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-2">
              Simple Workflow
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
              How it works
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400">
              Three steps from rough idea in chat to production link in your
              inbox.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-border-subtle bg-bg-elevated p-6 flex flex-col justify-between hover:border-zinc-700 transition-colors"
              >
                <div>
                  <span className="inline-block rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-400 mb-4">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-zinc-50 mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. What We Ship (Interactive Tabs + Clear Scope Boundaries) */}
        <section
          id="what-we-ship"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20 border-t border-border-subtle/60"
        >
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-2">
              Concrete 48-Hour Deliverables
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
              What we ship
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400">
              Click through each track to preview real 48-hour tasks. Pick any
              scope to pre-fill your async brief.
            </p>
          </div>

          <DeliverableTabs
            onSelectTaskScope={(category, prefillBrief) =>
              openModal({
                taskType: category,
                brief: prefillBrief,
                plan: "sprint",
              })
            }
          />
        </section>

        {/* 6. Pricing Section (With INR ₹ / USD $ Toggle) */}
        <section
          id="pricing"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20 border-t border-border-subtle/60"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-2">
                Transparent Fixed Pricing
              </p>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
                Simple plans in INR &amp; USD
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400">
                Start with a single 48-hour sprint or keep a dedicated async
                build lane open every month.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <span className="font-mono text-xs text-zinc-400">Currency:</span>
              <CurrencyToggle currency={currency} onChange={setCurrency} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRICING_PLANS.map((plan) => {
              const isHighlighted = Boolean(plan.highlighted);
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between ${
                    isHighlighted
                      ? "border border-emerald-500/45 bg-bg-elevated shadow-[0_0_40px_rgba(16,185,129,0.08)]"
                      : "border border-border-subtle bg-bg-elevated"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <h3 className="text-xl font-semibold text-zinc-50">
                        {plan.name}
                      </h3>
                      {plan.badge && (
                        <span
                          className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-medium ${
                            isHighlighted
                              ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                              : "border border-zinc-700 bg-zinc-900 text-zinc-300"
                          }`}
                        >
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex items-baseline gap-2 mb-3">
                      <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 tabular-nums">
                        {plan.price[currency]}
                      </span>
                      <span className="font-mono text-sm text-zinc-400">
                        {plan.cadence[currency]}
                      </span>
                    </div>

                    <p className="text-sm text-zinc-400 leading-relaxed pb-6 mb-6 border-b border-border-subtle">
                      <span className="text-zinc-200 font-medium">
                        Best for:{" "}
                      </span>
                      {plan.bestFor}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-zinc-200"
                        >
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                            <CheckIcon className="w-3.5 h-3.5" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openModal({ plan: plan.id })}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-colors ${
                      isHighlighted
                        ? "bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
                        : "border border-zinc-700 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRightIcon className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. FAQ Accordion */}
        <section
          id="faq"
          className="scroll-mt-20 mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-20 border-t border-border-subtle/60"
        >
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-2">
              Questions Answered Async
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
              Frequently asked questions
            </h2>
          </div>

          <FaqAccordion />
        </section>

        {/* 8. Final CTA Banner */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 pb-20">
          <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-bg-elevated px-6 py-12 sm:px-12 sm:py-16 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.12),transparent_65%)]"
            />
            <div className="relative mx-auto max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                2 async slots open this week
              </div>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-50 leading-tight">
                Got a task sitting on your to-do list? Drop it in chat today,
                see it live in 48 hours.
              </h2>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openModal()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm sm:text-base font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors"
                >
                  <ChatBubbleIcon className="w-4 h-4" />
                  <span>Start a Sprint in Chat</span>
                </button>
                {/* Direct WhatsApp link uses WHATSAPP_BASE_URL from src/data/shipchat.ts */}
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-bg-primary px-6 py-3.5 text-sm sm:text-base font-medium text-zinc-200 hover:border-zinc-600 transition-colors"
                >
                  <span>Message Directly on WhatsApp</span>
                  <ArrowRightIcon className="w-4 h-4 text-zinc-400" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-border-subtle bg-bg-primary">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="inline-flex items-center gap-2 font-medium text-zinc-300">
              <ShipChatLogo className="w-5 h-5" />
              ShipChat
            </span>
            <span>© {new Date().getFullYear()} ShipChat Studio. All rights reserved.</span>
          </div>

          <p className="font-mono text-xs text-zinc-400">
            Operating globally from IST — async across US, EU &amp; India
            timezones
          </p>

          <div className="flex items-center gap-5">
            {/* Placeholder WhatsApp & Email links configured in src/data/shipchat.ts */}
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </footer>

      {/* 3. Direct Async Start Modal */}
      <AsyncStartModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        currency={currency}
        initialPlan={modalPlan}
        initialTaskType={modalTaskType}
        initialBrief={modalBrief}
      />
    </div>
  );
}
