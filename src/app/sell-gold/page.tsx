"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Lightbulb, Minus, Plus } from "lucide-react";
import { SiteShell, useBooking } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";
import { GoldCalculatorSection } from "@/components/GoldCalculatorSection";
import { DOCUMENTS_REQUIRED } from "@/data/sgoldContent";

const SELL_FAQS = [
  {
    q: "What types of gold can I sell?",
    a: "You can sell unused jewellery, broken ornaments, and gold coins. We evaluate all types of gold assets with precision using modern XRF technology.",
  },
  {
    q: "How do you determine the value of my gold?",
    a: "We weigh your gold on calibrated precision balances, verify exact elemental purity via XRF in front of you, and apply live market-linked pricing.",
  },
  {
    q: "Will my gold be damaged during testing?",
    a: "Never. XRF testing is completely non-destructive—no melting, scraping, or acid damage to your ornaments.",
  },
  {
    q: "How do I receive my payment?",
    a: "Accept our offer and receive instant payment via Spot Cash (within statutory limits), UPI, IMPS, or RTGS bank transfer.",
  },
];

function SellGoldContent() {
  const { openQuote } = useBooking();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <PageHeroBanner
        kicker="Sell Gold"
        title="Get the best possible"
        highlight="rate for your old gold."
        subtitle="Whether it's unused jewellery, broken ornaments, or gold coins, we evaluate your assets with precision using modern XRF technology and offer instant payout."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="#calculator"
            className="btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover sm:w-auto"
          >
            <span>Check Valuation</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => openQuote("Sell Gold & Get Cash for Gold")}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-hairline-strong bg-surface px-6 py-3.5 text-xs font-semibold tracking-wider text-ink uppercase transition hover:border-accent hover:text-accent sm:w-auto"
          >
            <span>Book Branch Visit</span>
          </button>
        </div>
      </PageHeroBanner>

      <GoldCalculatorSection onOpenQuote={(svc) => openQuote(svc)} />

      {/* 3-Step Process */}
      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              How to sell your gold
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              A straightforward, transparent 3-step process.
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Visit a Branch",
                body: "Bring your gold and a valid government ID to any of our secure branches.",
              },
              {
                num: "02",
                title: "Live Valuation",
                body: "We test the gold right in front of you without melting or damaging it.",
              },
              {
                num: "03",
                title: "Instant Payout",
                body: "Accept our offer based on live market rates and receive immediate payment.",
              },
            ].map((s, idx) => (
              <Reveal key={s.num} delay={idx * 0.08}>
                <div className="h-full rounded-3xl border border-hairline bg-surface p-7 transition hover:-translate-y-1 hover:border-accent/50">
                  <span className="font-mono text-xs font-bold text-accent">
                    STEP {s.num}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Editorial Copy Cards */}
          <div className="mt-16 grid grid-cols-1 gap-7 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-hairline bg-surface p-8">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Sell Gold &amp; Upgrade Your Collection
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  If you have gold jewellery that you do not use anymore, you
                  can sell it for instant cash at S Gold. Whether during
                  financial needs or when upgrading old jewellery to modern
                  designs, we guarantee fair evaluation and immediate liquidity.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-surface-dark p-8 text-surface-dark-ink">
                <p className="font-mono text-xs tracking-wider text-gold-bright uppercase">
                  Instant Cash for Gold
                </p>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                  Exchange jewellery bought from any jeweler &amp; get the best
                  rate instantly.
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-white/70">
                  Serving customers across Telangana, Andhra Pradesh, Karnataka,
                  Tamil Nadu, Kerala, and the North Region (*conditions apply).
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Preparation / What to Bring */}
      <section className="border-y border-hairline bg-canvas-alt py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Preparation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              What to Bring With You
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-ink-soft">
              To ensure a smooth and instant transaction, please carry the
              following documents when you visit our S Gold branch.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DOCUMENTS_REQUIRED.map((doc, idx) => (
              <Reveal key={doc.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-hairline bg-surface p-6">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    {doc.code}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                    {doc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {doc.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-hairline bg-surface p-5">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <p className="text-sm text-ink-soft">
                <strong className="text-ink">Pro Tip:</strong> Bringing the
                original purchase invoice can often help us provide an even
                better valuation for your gold.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="font-serif text-3xl font-semibold text-ink">
            Sell Gold FAQ
          </h2>
          <div className="mt-8 space-y-3">
            {SELL_FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-hairline bg-surface"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left sm:p-6"
                  >
                    <span className="font-serif text-lg font-semibold text-ink sm:text-xl">
                      {item.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-hairline">
                      {isOpen ? (
                        <Minus className="h-4 w-4 text-accent" />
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
                        className="overflow-hidden"
                      >
                        <p className="border-t border-hairline px-4 pt-3 pb-5 text-sm leading-relaxed text-ink-soft sm:px-6 sm:pt-4 sm:pb-6">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default function SellGoldPage() {
  return (
    <SiteShell>
      <SellGoldContent />
    </SiteShell>
  );
}
