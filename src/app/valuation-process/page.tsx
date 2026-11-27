"use client";

import React from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SiteShell, useBooking } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";

function ValuationContent() {
  const { openQuote } = useBooking();

  return (
    <>
      <PageHeroBanner
        kicker="Trust Protocol"
        title="How We Value"
        highlight="Your Assets"
        subtitle="At S Gold, valuation isn't a secret. It's a science. We combine technology, market data, and complete transparency to ensure you get the absolute best price."
      />

      {/* 3 Pillars */}
      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {[
              {
                title: "Scientific Testing",
                body: "We use high-precision XRF testing machines to check gold purity without any damage or melting. You see the results on the screen in seconds.",
              },
              {
                title: "Live Market Indexing",
                body: "Our valuation is synced with global live market rates. We don't use arbitrary shop rates; we use the real value of gold in real-time.",
              },
              {
                title: "Transparent Math",
                body: "Total Weight - Impurity Deduction - Nominal Service Fee = Final Quote. Every calculation is explained to you before we proceed.",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-hairline bg-surface p-6 sm:p-8">
                  <span className="font-mono text-xs font-semibold text-accent">
                    0{i + 1}
                  </span>
                  <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
                    {card.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                    {card.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* XRF vs Acid Test Comparison */}
          <div className="mt-20">
            <Reveal>
              <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
                XRF Technology vs. Traditional Methods
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-ink-soft">
                Most local buyers still use the &quot;Acid Test&quot; or
                &quot;Touchstone&quot; method, which is subjective and can
                damage your jewellery. At S Gold, we believe in scientific
                precision.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-3xl border border-hairline bg-canvas-alt p-8">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline-strong bg-surface text-ink-muted">
                      <X className="h-4 w-4" />
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-ink">
                      Traditional Acid Test
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    Requires scratching the gold on a stone, causing minor
                    weight loss and subjective results based on the buyer&apos;s
                    eye.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="h-full rounded-3xl bg-surface-dark p-8 text-surface-dark-ink">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-fg">
                      <Check className="h-4 w-4" />
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      S Gold XRF Analysis
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">
                    Non-destructive X-Ray Fluorescence provides a printed report
                    of every metal present (Silver, Copper, etc.) alongside the
                    exact gold percentage. High Precision Spectrum Analysis in
                    seconds.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* The Transparency Math */}
          <div className="mt-20 border-t border-hairline pt-16">
            <Reveal>
              <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
                The Transparency Math
              </h2>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  title: "01. Gross Weight",
                  badge: "+ Weight",
                  body: "We weigh your ornaments on high-precision scales calibrated daily.",
                },
                {
                  title: "02. Impurity Deduction",
                  badge: "- Purity Loss",
                  body: "XRF testing determines the exact gold content. Stones/Beads are excluded.",
                },
                {
                  title: "03. Final Valuation",
                  badge: "= Your Cash",
                  body: "Net Gold Weight × Live Market Price = Your Payout.",
                },
              ].map((step, i) => (
                <Reveal key={step.title} delay={i * 0.07}>
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-7">
                    <div>
                      <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                        {step.badge}
                      </span>
                      <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-ink-soft">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12}>
              <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-hairline bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs tracking-wider text-accent uppercase">
                    Our Valuation Guarantee
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-ink">
                    If you find a better documented quote for the same purity
                    and weight on the same day, we promise to match or beat it.
                    We are committed to being the highest payer in the region.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openQuote("Price Match & Valuation")}
                  className="btn-shimmer inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover sm:w-auto"
                >
                  <span>Book Free XRF Test</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ValuationProcessPage() {
  return (
    <SiteShell>
      <ValuationContent />
    </SiteShell>
  );
}
