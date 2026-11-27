"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Shield } from "lucide-react";
import { SiteShell, useBooking } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";
import { HOME_TESTIMONIALS } from "@/data/sgoldContent";

function WhyUsContent() {
  const { openQuote } = useBooking();

  return (
    <>
      <PageHeroBanner
        kicker="Why S Gold"
        title="Modern trust,"
        highlight="not old-style clutter"
        subtitle="The experience is designed to feel clear and premium from the first click: quick value proposition, visible trust, simple actions, and no confusion."
      />

      {/* Metrics Strip */}
      <section className="border-b border-hairline bg-surface py-10 sm:py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 sm:gap-6 sm:px-8 lg:grid-cols-4">
          {[
            { num: "10+", label: "Years Experience" },
            { num: "50K+", label: "Happy Customers" },
            { num: "2 Tons+", label: "Gold Evaluated" },
            { num: "15+", label: "Branches" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <div className="rounded-2xl border border-hairline bg-canvas p-4 text-center sm:p-6">
                <p className="font-serif text-3xl font-semibold text-accent sm:text-4xl">
                  {stat.num}
                </p>
                <p className="mt-1.5 text-xs font-medium text-ink-muted">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core Benefits + Payout & Security */}
      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Transparent Gold Testing",
                body: "Every ornament is tested in front of you with clear explanation and zero hidden steps.",
              },
              {
                num: "02",
                title: "Instant Payment",
                body: "Accept the offer and receive your payout quickly through cash, UPI, or bank transfer.",
              },
              {
                num: "03",
                title: "Trusted Local Experience",
                body: "Designed for Hyderabad customers who want speed, trust, and a premium service flow.",
              },
            ].map((c, idx) => (
              <Reveal key={c.num} delay={idx * 0.07}>
                <div className="h-full rounded-3xl border border-hairline bg-surface p-7">
                  <span className="font-mono text-xs font-bold text-accent">
                    {c.num}
                  </span>
                  <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
                    {c.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-hairline bg-surface p-8">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Our Payout Excellence
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-ink-soft">
                  {[
                    "Spot Cash payments (under regulatory limits)",
                    "Instant IMPS / RTGS for large amounts",
                    "No hidden service charges or commission",
                    "UPI transfers for smaller, quick payouts",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-surface-dark p-8 text-surface-dark-ink">
                <h3 className="font-serif text-2xl font-semibold text-white">
                  Unmatched Security
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-white/75">
                  {[
                    "CCTV monitored testing areas",
                    "Secure, high-grade vault storage",
                    "Fully insured gold handling",
                    "Privacy-first customer verification",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Shield className="h-4 w-4 shrink-0 text-gold-bright" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Testimonials */}
          <div className="mt-20">
            <h3 className="font-serif text-3xl font-semibold text-ink">
              Hear it from customers
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOME_TESTIMONIALS.map((t, i) => (
                <Reveal key={t.title} delay={i * 0.06}>
                  <div className="h-full rounded-3xl border border-hairline bg-surface p-7">
                    <h4 className="font-serif text-xl font-semibold text-ink">
                      {t.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      “{t.quote}”
                    </p>
                    <p className="mt-5 font-mono text-xs text-ink-muted">
                      {t.author}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:mt-14 sm:flex-row sm:flex-wrap sm:gap-4">
            <button
              type="button"
              onClick={() => openQuote("Instant Valuation")}
              className="btn-shimmer inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover sm:w-auto"
            >
              <span>Get Instant Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              href="/locations"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline-strong px-6 py-4 text-xs font-semibold tracking-wider text-ink uppercase transition hover:border-accent hover:text-accent sm:w-auto"
            >
              <span>Find a Branch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function WhyUsPage() {
  return (
    <SiteShell>
      <WhyUsContent />
    </SiteShell>
  );
}
