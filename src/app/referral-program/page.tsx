"use client";

import React from "react";
import { ArrowUpRight, Award, Infinity as InfinityIcon, Users } from "lucide-react";
import { SiteShell, useBooking } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";

function ReferralContent() {
  const { openQuote } = useBooking();

  return (
    <>
      <PageHeroBanner
        kicker="Community"
        title="S Gold Referral"
        highlight="Program"
        subtitle="Share the trust, earn the rewards. Help your friends get the best price for their gold and earn an instant bonus when they complete a transaction."
      >
        <button
          type="button"
          onClick={() => openQuote("Referral Code Request")}
          className="btn-shimmer inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover"
        >
          <span>Get Your Referral Code</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </PageHeroBanner>

      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {[
              {
                Icon: Award,
                title: "Earn Instant Rewards",
                body: "Get a referral bonus for every successful gold sale completed by your referred friend.",
              },
              {
                Icon: InfinityIcon,
                title: "No Limit on Earnings",
                body: "The more people you refer, the more you earn. There is absolutely no cap on your potential rewards.",
              },
              {
                Icon: Users,
                title: "Trusted by Many",
                body: "Refer your friends to a brand they can trust for transparency and the highest gold prices.",
              },
            ].map(({ Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-hairline bg-surface p-6 sm:p-8">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 font-serif text-2xl font-semibold text-ink">
                    {title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20">
            <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
              How to Participate
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  num: "01",
                  title: "Get Your Code",
                  body: "Visit any S Gold branch and ask for your unique referral ID.",
                },
                {
                  num: "02",
                  title: "Share with Friends",
                  body: "Give your code to friends looking to sell gold or release pledges.",
                },
                {
                  num: "03",
                  title: "They Transact",
                  body: "When they use your code during their transaction, our system logs it.",
                },
                {
                  num: "04",
                  title: "You Get Paid",
                  body: "Receive your referral bonus instantly via UPI or bank transfer.",
                },
              ].map((s, idx) => (
                <Reveal key={s.num} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl border border-hairline bg-surface p-6">
                    <span className="font-mono text-xs font-bold text-accent">
                      {s.num}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-soft">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Referral FAQ */}
          <div className="mt-16 rounded-3xl border border-hairline bg-canvas-alt p-8 sm:p-10">
            <h3 className="font-serif text-2xl font-semibold text-ink">
              Referral FAQ
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  q: "Who can join the program?",
                  a: "Anyone who has successfully transacted with S Gold or is a registered member can join.",
                },
                {
                  q: "When do I receive the payout?",
                  a: "Referral bonuses are processed within 24 hours of the referred customer completing their transaction.",
                },
                {
                  q: "Is there a limit to referrals?",
                  a: "No! You can refer as many people as you want and earn for every single successful transaction.",
                },
              ].map((item) => (
                <div key={item.q}>
                  <p className="font-semibold text-ink">{item.q}</p>
                  <p className="mt-2 text-sm text-ink-soft">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ReferralProgramPage() {
  return (
    <SiteShell>
      <ReferralContent />
    </SiteShell>
  );
}
