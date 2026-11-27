"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Minus, Plus, ShieldCheck } from "lucide-react";
import { SiteShell, useBooking } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";

const ABOUT_FAQS = [
  {
    q: "Who are you and what do you do?",
    a: "S Gold is one of Hyderabad’s most trusted gold buyers, offering a secure, premium, and transparent experience for selling and releasing gold.",
  },
  {
    q: "What makes your gold buying service trustworthy?",
    a: "Every evaluation uses calibrated German-technology XRF machines right in front of you, with zero melting and transparent live-market rate calculations.",
  },
  {
    q: "What is your mission?",
    a: "Our mission is to replace confusing pricing and opaque practices with scientific purity readings, respectful private service, and instant payouts.",
  },
  {
    q: "How do you ensure accurate gold testing?",
    a: "We test ornaments non-destructively using X-Ray Fluorescence (XRF) spectroscopy, showing elemental purity percentages clearly on screen in seconds.",
  },
  {
    q: "Why should I choose your service over others?",
    a: "With 10+ years of legacy in Hyderabad, 20+ accessible branches, free evaluations, and instant Cash, UPI, IMPS, or RTGS transfers, S Gold delivers highest market value without deductions or pressure.",
  },
];

function AboutContent() {
  const { openQuote } = useBooking();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <PageHeroBanner
        kicker="About Us"
        title="Hyderabad's most trusted"
        highlight="Gold Buyers."
        subtitle="S Gold is committed to offering a premium, secure, and entirely transparent standard for exchanging and releasing gold."
      >
        <button
          type="button"
          onClick={() => openQuote("Consultation from About Us")}
          className="btn-shimmer inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover"
        >
          <span>Get Instant Quote</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </PageHeroBanner>

      {/* Mission & Animated Architectural Geometry */}
      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:gap-12 sm:px-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Our Mission
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Scientific precision in a calm, respectful environment
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              The gold-selling industry is often cluttered with confusing pricing
              and opaque practices. Our mission is to streamline this process by
              using certified German-technology XRF machines to provide an exact
              purity reading right in front of your eyes.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              We take pride in providing a highly secure and premium environment
              where our customers feel valued and respected throughout the
              entire evaluation and payout process.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-md sm:gap-4">
              <div className="rounded-2xl border border-hairline bg-surface p-4 sm:p-5">
                <p className="font-serif text-2xl font-semibold text-accent sm:text-3xl">
                  XRF
                </p>
                <p className="mt-1 text-xs font-medium text-ink-muted">
                  Certified Testing
                </p>
              </div>
              <div className="rounded-2xl border border-hairline bg-surface p-4 sm:p-5">
                <p className="font-serif text-2xl font-semibold text-accent sm:text-3xl">
                  100%
                </p>
                <p className="mt-1 text-xs font-medium text-ink-muted">
                  Transparency
                </p>
              </div>
            </div>
          </Reveal>

          {/* Pure Geometric Heritage Timeline Visual (zero images) */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-3xl bg-surface-dark p-6 text-surface-dark-ink shadow-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs tracking-widest text-gold-bright uppercase">
                  10+ Years Heritage
                </span>
                <ShieldCheck className="h-4 w-4 text-gold-bright" />
              </div>

              <div className="mt-6 space-y-6">
                {[
                  {
                    year: "Legacy",
                    heading: "Trusted Legacy in Hyderabad",
                    body: "Established 10 years ago in Hyderabad and grown into a trusted household name across Telangana and Andhra Pradesh.",
                  },
                  {
                    year: "Standards",
                    heading: "About S Gold",
                    body: "Recognized among the best-certified jewellery buyers in Hyderabad, guided by expert professionals from first evaluation to settlement.",
                  },
                  {
                    year: "Payouts",
                    heading: "Best Payouts & Pledge Release",
                    body: "We buy your gold assets for instant cash and help customers release pledged gold from banks, pawnshops, and financiers.",
                  },
                ].map((block, i) => (
                  <motion.div
                    key={block.year}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="border-l-2 border-gold-bright/50 pl-4"
                  >
                    <p className="font-mono text-[10px] tracking-widest text-gold-bright uppercase">
                      {block.year}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-white">
                      {block.heading}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                      {block.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* About FAQ */}
      <section className="border-t border-hairline bg-canvas-alt py-14 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              FAQ
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Frequently asked questions
            </h2>
          </Reveal>

          <div className="mt-8 space-y-3">
            {ABOUT_FAQS.map((item, idx) => {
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

export default function AboutPage() {
  return (
    <SiteShell>
      <AboutContent />
    </SiteShell>
  );
}
