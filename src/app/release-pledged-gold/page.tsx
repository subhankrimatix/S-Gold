"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { SiteShell, useBooking } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";
import { DOCUMENTS_REQUIRED } from "@/data/sgoldContent";

const RELEASE_STEPS = [
  {
    num: "01",
    title: "Share Details",
    body: "Let us know the pledge receipt details, total loan amount, and location.",
  },
  {
    num: "02",
    title: "Joint Visit",
    body: "Our executive will accompany you to the bank or financier.",
  },
  {
    num: "03",
    title: "We Pay & Release",
    body: "We clear your pending dues so your gold is released instantly.",
  },
  {
    num: "04",
    title: "Final Evaluation",
    body: "Back at our office, we evaluate the gold and settle the final difference with you.",
  },
];

const RELEASE_FAQS = [
  {
    q: "What is pledged gold release service?",
    a: "Our pledged gold release service helps you clear your outstanding loan with banks or pawnbrokers, retrieve your gold, and receive the remaining value after fair XRF evaluation.",
  },
  {
    q: "Will someone assist me during the process?",
    a: "Yes. An experienced S Gold executive accompanies you directly to your bank or financier to complete the settlement smoothly.",
  },
  {
    q: "Do you directly pay the loan amount?",
    a: "Yes, we settle your outstanding principal and interest directly with the bank or pawnbroker so your ornaments are released immediately.",
  },
  {
    q: "How do I receive the remaining value?",
    a: "Once evaluated at our branch, the net difference is transferred to you immediately via Cash (within limits), UPI, IMPS, or RTGS.",
  },
];

function ReleaseGoldContent() {
  const { openQuote } = useBooking();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <PageHeroBanner
        kicker="Release Pledged Gold"
        title="Struggling with high interest on pledged gold?"
        highlight="Release it today."
        subtitle="We help you clear your debts with banks or pawnbrokers. We pay the release amount, retrieve your gold, evaluate it fairly, and give you the remaining value in instant cash."
      >
        <button
          type="button"
          onClick={() => openQuote("Release Pledged Gold")}
          className="btn-shimmer inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-7 py-4 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover"
        >
          <span>Get Help Releasing Gold</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </PageHeroBanner>

      {/* 4 Step Release Workflow */}
      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {RELEASE_STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.07}>
                <div className="h-full rounded-3xl border border-hairline bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50 sm:p-7">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-accent-fg">
                    {step.num}
                  </span>
                  <h2 className="mt-5 font-serif text-2xl font-semibold text-ink">
                    {step.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-7 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-hairline bg-surface p-8">
                <h3 className="font-serif text-3xl font-semibold text-ink">
                  Release Pledged Gold &amp; Buy
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  Do you have any gold pledged at a bank, a pawnshop, or
                  pawnbroker? S Gold is a trusted jewellery buyer in Hyderabad
                  that helps you release pledged gold and offers competitive
                  instant value for your ornaments. We handle everything from
                  settling your release dues to offering you the best live rate.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-surface-dark p-8 text-surface-dark-ink">
                <p className="font-mono text-xs tracking-wider text-gold-bright uppercase">
                  Customer-First Approach
                </p>
                <h3 className="mt-3 font-serif text-3xl font-semibold text-white">
                  Registered pledge liberation &amp; purchase under one roof
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/75">
                  We are among the select registered outfits in Hyderabad
                  offering both end-to-end release of pledged gold and direct
                  post-release valuation—so you avoid compounding interest and
                  keep maximum equity.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="border-y border-hairline bg-canvas-alt py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-serif text-3xl font-semibold text-ink">
              What to Bring With You
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DOCUMENTS_REQUIRED.map((doc, idx) => (
              <Reveal key={doc.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-hairline bg-surface p-6">
                  <span className="font-mono text-[11px] font-semibold text-accent uppercase">
                    {doc.code}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                    {doc.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{doc.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 className="font-serif text-3xl font-semibold text-ink">
            Pledged Gold FAQ
          </h2>
          <div className="mt-8 space-y-3">
            {RELEASE_FAQS.map((item, idx) => {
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

export default function ReleasePledgedGoldPage() {
  return (
    <SiteShell>
      <ReleaseGoldContent />
    </SiteShell>
  );
}
