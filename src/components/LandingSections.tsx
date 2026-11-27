"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Minus,
  PhoneCall,
  Plus,
  ShieldCheck,
} from "lucide-react";
import {
  CONTACT_DETAILS,
  HOME_FAQS,
  HOME_TESTIMONIALS,
  SEVEN_COMMITMENTS,
  WORKFLOW_STEPS,
} from "@/data/sgoldContent";
import { Reveal } from "./MotionPrimitives";
import { GoldCalculatorSection } from "./GoldCalculatorSection";

const PROCESS_TABS = [
  {
    id: "evaluate",
    tab: "Evaluate",
    badge: "Live purity check",
    title: "Transparent gold testing in front of you",
    description:
      "We check purity and weight clearly so customers understand every step before any offer is made.",
    metricLabel: "Method",
    metricValue: "German XRF · Zero Melt",
  },
  {
    id: "quote",
    tab: "Quote",
    badge: "Market-linked pricing",
    title: "Receive a fair quote based on current rates",
    description:
      "Turn valuation into confidence with a fast, premium quoting experience built for clarity and trust.",
    metricLabel: "Rate",
    metricValue: "₹7,210 / g (22K)",
  },
  {
    id: "paid",
    tab: "Get Paid",
    badge: "Instant payout",
    title: "Accept and receive instant payment",
    description:
      "Finish the visit quickly with cash, UPI, or bank transfer through a clean, high-trust service flow.",
    metricLabel: "Status",
    metricValue: "Ready · 15 Min Settlement",
  },
];

export function LandingSections({
  onOpenQuote,
}: {
  onOpenQuote: (service?: string, branch?: string) => void;
}) {
  const [activeTab, setActiveTab] = useState("evaluate");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const currentTab =
    PROCESS_TABS.find((t) => t.id === activeTab) ?? PROCESS_TABS[0];

  return (
    <>
      {/* 1. OUR SERVICES */}
      <section className="bg-canvas py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                  Our Services
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-5xl">
                  Solutions built around your gold needs
                </h2>
              </div>
              <p className="max-w-md text-sm text-ink-soft">
                Clear services, transparent process, and a premium experience
                from valuation to payout.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-7 lg:grid-cols-2">
            {/* Service 1: Sell Gold */}
            <Reveal delay={0.06}>
              <div className="group flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-accent-soft px-3.5 py-1 font-mono text-xs font-semibold text-accent">
                      01 · Instant Cash
                    </span>
                    <span className="font-mono text-xs text-ink-muted">
                      XRF Non-Destructive
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-ink sm:mt-6 sm:text-3xl">
                    Sell Gold
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                    If you have gold jewellery that you do not use anymore, you
                    can sell it for instant cash at S Gold.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-hairline pt-5 sm:mt-8 sm:pt-6">
                  <Link
                    href="/sell-gold"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-xs font-semibold tracking-wider text-ink uppercase transition hover:border-accent hover:text-accent"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenQuote("Sell Gold & Get Cash for Gold")}
                    className="btn-shimmer inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover"
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Service 2: Release Pledged Gold */}
            <Reveal delay={0.12}>
              <div className="group flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface-dark p-6 text-surface-dark-ink transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-white/10 px-3.5 py-1 font-mono text-xs font-semibold text-gold-bright">
                      02 · End-to-End Help
                    </span>
                    <span className="font-mono text-xs text-white/60">
                      Bank &amp; Pawnbroker
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-white sm:mt-6 sm:text-3xl">
                    Release Pledged Gold
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                    If your gold is pledged at a bank, pawnshop, or pawnbroker,
                    S Gold can help release it and buy it back for cash.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5 sm:mt-8 sm:pt-6">
                  <Link
                    href="/release-pledged-gold"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:border-gold-bright hover:text-gold-bright"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenQuote("Release Pledged Gold")}
                    className="btn-shimmer inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover"
                  >
                    <span>Get Quote</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE GOLD CALCULATOR & MARKET TRENDS */}
      <GoldCalculatorSection onOpenQuote={(svc) => onOpenQuote(svc)} />

      {/* 3. OUR TRANSPARENT WORKFLOW — THE S GOLD STANDARD */}
      <section id="workflow" className="bg-canvas py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Our Transparent Workflow
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-5xl">
                The S Gold Standard
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
            {WORKFLOW_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="group flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/55 hover:shadow-lg sm:p-6">
                  <div>
                    <span className="font-mono text-xs font-semibold tracking-widest text-accent">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-ink sm:mt-4">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:mt-2.5">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5 h-[2px] w-10 bg-gold/40 transition-all duration-300 group-hover:w-full group-hover:bg-accent sm:mt-6" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FROM GOLD EVALUATION TO INSTANT CASH — INTERACTIVE 3-STEP & PLEDGE HIGHLIGHT */}
      <section className="border-y border-hairline bg-canvas-alt py-14 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 sm:gap-10 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Simple Gold Process
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-5xl">
              From gold evaluation to instant cash
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
              Our transparent process ensures every customer understands how
              their gold is valued, quoted, and converted into cash.
            </p>

            <div className="mt-7 flex flex-wrap gap-2 sm:mt-8">
              {PROCESS_TABS.map((t) => {
                const active = t.id === activeTab;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition sm:px-5 sm:py-2.5 ${
                      active
                        ? "bg-accent text-accent-fg"
                        : "border border-hairline bg-surface text-ink-soft hover:border-accent"
                    }`}
                  >
                    {t.tab}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTab.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-6 rounded-3xl border border-hairline bg-surface p-5 shadow-sm sm:p-7"
              >
                <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                  {currentTab.badge}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-ink sm:text-2xl">
                  {currentTab.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                  {currentTab.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4 font-mono text-xs">
                  <span className="text-ink-muted">{currentTab.metricLabel}</span>
                  <span className="font-semibold text-accent">
                    {currentTab.metricValue}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-3xl bg-surface-dark p-6 text-surface-dark-ink shadow-xl sm:p-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 font-mono text-[11px] text-gold-bright uppercase">
                <ShieldCheck className="h-3.5 w-3.5" />
                Secure &amp; Trusted
              </span>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-white sm:text-4xl">
                Instant Cash Against Your Gold
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 sm:mt-4 sm:text-base">
                Get quick cash for your gold jewellery with transparent
                valuation and secure handling. Our trusted process ensures clear
                testing in front of you and instant payout options tailored to
                your preference.
              </p>

              <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-5 sm:mt-8 sm:p-6">
                <p className="font-mono text-xs tracking-wider text-gold-bright uppercase">
                  Premium Gold Selling Experience
                </p>
                <p className="mt-2 font-serif text-xl text-white sm:text-2xl">
                  Instant value, trusted process, plus you.
                </p>
                <p className="mt-2 text-sm text-white/70">
                  It only takes a few minutes to evaluate your gold, receive a
                  fair quote, and get paid transparently.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenQuote("Instant Cash Against Gold")}
                    className="btn-shimmer inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover sm:w-auto"
                  >
                    <span>Get Instant Quote</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <a
                    href={CONTACT_DETAILS.primaryTel}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:border-gold-bright hover:text-gold-bright sm:w-auto"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SEVEN TRUST COMMITMENTS & WHY S GOLD */}
      <section className="bg-canvas py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Still confused where to sell gold?
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-5xl">
                Trusted gold selling, made simple and secure.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                Get a free evaluation, a fair spot cash offer, and a smooth
                process without damage to your jewellery. You can also choose
                RTGS or IMPS, depending on what works best for you.
              </p>
              <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
                <button
                  type="button"
                  onClick={() => onOpenQuote("Free Gold Evaluation")}
                  className="btn-shimmer inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover sm:w-auto"
                >
                  <span>Get Free Evaluation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href={CONTACT_DETAILS.primaryTel}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline-strong px-6 py-3.5 text-xs font-semibold tracking-wider text-ink uppercase transition hover:border-accent hover:text-accent sm:w-auto"
                >
                  <span>Call for Free Consultation</span>
                </a>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {SEVEN_COMMITMENTS.map((item, idx) => (
                <Reveal key={item.num} delay={idx * 0.04}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-hairline bg-surface p-4 transition hover:border-accent/45 sm:p-5">
                    <span className="font-mono text-xs font-bold text-accent">
                      {item.num}
                    </span>
                    <p className="text-sm leading-relaxed font-medium text-ink">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Core Benefits 01-03 */}
          <div className="mt-14 border-t border-hairline pt-12 sm:mt-20 sm:pt-16">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                    Why S Gold
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                    Modern trust, not old-style clutter
                  </h3>
                </div>
                <Link
                  href="/why-us"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent uppercase hover:underline"
                >
                  <span>Explore Why Choose Us</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  num: "01",
                  title: "Transparent Gold Testing",
                  desc: "Every ornament is tested in front of you with clear explanation and zero hidden steps.",
                },
                {
                  num: "02",
                  title: "Instant Payment",
                  desc: "Accept the offer and receive your payout quickly through cash, UPI, or bank transfer.",
                },
                {
                  num: "03",
                  title: "Trusted Local Experience",
                  desc: "Designed for Hyderabad customers who want speed, trust, and a premium service flow.",
                },
              ].map((b, i) => (
                <Reveal key={b.num} delay={i * 0.07}>
                  <div className="h-full rounded-3xl border border-hairline bg-surface p-7 transition hover:-translate-y-1 hover:border-accent/45">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft font-mono text-xs font-semibold text-accent">
                      {b.num}
                    </span>
                    <h4 className="mt-5 font-serif text-2xl font-semibold text-ink">
                      {b.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                      {b.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. NEARBY BRANCHES & TESTIMONIALS */}
      <section className="border-y border-hairline bg-canvas-alt py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                  Nearby Branches
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-5xl">
                  Find a branch and walk in
                </h2>
              </div>
              <Link
                href="/locations"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline-strong bg-surface px-5 py-2.5 text-xs font-semibold tracking-wider text-ink uppercase transition hover:border-accent hover:text-accent"
              >
                <span>View All 20+ Branches</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-3">
            {[
              {
                name: "Khairatabad",
                note: "Head Office · Plot No. 6-2-198/3, Siva Sai Nilayam, Opp. SBI Bank",
              },
              {
                name: "Karwan",
                note: "Jaffar Guda, Satnarayan Nagar, Karwan, Hyderabad",
              },
              {
                name: "Kukatpally",
                note: "Near BJP Office, Opp. Reliance Digital, Kukatpally",
              },
            ].map((branch, idx) => (
              <Reveal key={branch.name} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-accent">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        Premium branch experience
                      </span>
                      <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                        Open
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                      {branch.name}
                    </h3>
                    <p className="mt-2 text-sm text-ink-soft">{branch.note}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenQuote("Branch Visit", branch.name)}
                    className="mt-6 inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold text-accent uppercase hover:underline"
                  >
                    <span>Book Visit</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Testimonials */}
          <div className="mt-14 sm:mt-20">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Testimonials
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Hear it from customers
              </h3>
            </Reveal>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-8 sm:gap-6 md:grid-cols-3">
              {HOME_TESTIMONIALS.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.07}>
                  <article className="flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-6 sm:p-7">
                    <div>
                      <p className="font-mono text-xs font-semibold text-gold uppercase">
                        ★★★★★ Verified Experience
                      </p>
                      <h4 className="mt-3 font-serif text-xl font-semibold text-ink">
                        {t.title}
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                        “{t.quote}”
                      </p>
                    </div>
                    <p className="mt-6 border-t border-hairline pt-4 font-mono text-xs text-ink-muted">
                      {t.author}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. READY TO SELL CTA + FAQ */}
      <section className="bg-canvas py-14 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="rounded-3xl bg-surface-dark p-6 text-surface-dark-ink sm:rounded-[32px] sm:p-12">
              <div className="flex flex-col items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs tracking-[0.2em] text-gold-bright uppercase">
                    Ready to sell?
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-white sm:text-5xl">
                    Turn trust into action with one clear next step
                  </h2>
                  <p className="mt-3 text-sm text-white/75 sm:mt-4 sm:text-base">
                    Sell gold or release your pledge with confidence. Visit us
                    in-store for a transparent, premium experience that puts you
                    first.
                  </p>
                </div>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={() => onOpenQuote("Book a Branch Visit")}
                    className="btn-shimmer inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover sm:w-auto"
                  >
                    <span>Book a Visit</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <Link
                    href="/contact-us"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-4 text-xs font-semibold tracking-wider text-white uppercase transition hover:border-gold-bright hover:text-gold-bright sm:w-auto"
                  >
                    <span>Talk to an Expert</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Frequently Asked Questions */}
          <div className="mt-14 grid grid-cols-1 gap-8 sm:mt-20 sm:gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                FAQ
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Frequently asked questions
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Everything you need to know about our gold selling and pledging
                process.
              </p>
              <div className="mt-6 flex items-center gap-2 text-xs text-ink-muted">
                <Check className="h-4 w-4 text-accent" />
                <span>Free evaluation · Zero obligation</span>
              </div>
            </Reveal>

            <div className="space-y-3 lg:col-span-8">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-accent bg-surface"
                        : "border-hairline bg-surface/65 hover:border-hairline-strong"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left sm:p-6"
                    >
                      <span className="font-serif text-lg font-semibold text-ink sm:text-xl">
                        {faq.q}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                          isOpen
                            ? "border-accent bg-accent text-accent-fg"
                            : "border-hairline text-ink"
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-hairline px-4 pt-3 pb-5 text-sm leading-relaxed text-ink-soft sm:px-6 sm:pt-4 sm:pb-6">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
