"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import { CityInfo, CONTACT_DETAILS } from "@/data/sgoldContent";
import { PageHeroBanner, Reveal } from "./MotionPrimitives";
import { useBooking } from "./SiteShell";

export function CityLocationView({ cityInfo }: { cityInfo: CityInfo }) {
  const { openQuote } = useBooking();

  return (
    <>
      <PageHeroBanner
        kicker={`Locations · ${cityInfo.city}`}
        title={`Gold Buyers in ${cityInfo.city} –`}
        highlight="Get the Highest Price for Your Gold."
        subtitle="Instant Cash for Gold | Trusted Gold Buyers Near You | 100% Transparent Evaluation"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => openQuote(`Free Valuation in ${cityInfo.city}`, cityInfo.city)}
            className="btn-shimmer inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover sm:w-auto"
          >
            <span>Get Free Gold Valuation</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <a
            href={CONTACT_DETAILS.primaryTel}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-hairline-strong bg-surface px-6 py-3.5 text-xs font-semibold tracking-wider text-ink uppercase transition hover:border-accent hover:text-accent sm:w-auto"
          >
            <PhoneCall className="h-4 w-4 text-accent" />
            <span>Call Now</span>
          </a>
        </div>
      </PageHeroBanner>

      {/* Why Choose Us & Services */}
      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Sell Your Gold in {cityInfo.city} with Trust &amp; Transparency
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-soft">
                At S Gold, we offer the best value for your gold in{" "}
                {cityInfo.city}. Whether it’s old jewellery, broken ornaments,
                or unused gold, we ensure instant cash payment, live gold rate
                calculation, no hidden charges, and a professional testing
                process.
              </p>

              <div className="mt-7 space-y-3">
                {[
                  `Highest gold rate in ${cityInfo.city}`,
                  "Instant payment (Cash / Bank Transfer)",
                  "Karat meter testing (no damage to jewellery)",
                  "Trusted by 1000+ customers",
                  "Quick process – within 10 minutes",
                ].map((reason, idx) => (
                  <div
                    key={reason}
                    className="flex items-center gap-4 rounded-2xl border border-hairline bg-surface p-4"
                  >
                    <span className="font-mono text-xs font-bold text-accent">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium text-ink">
                      {reason}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="rounded-3xl bg-surface-dark p-6 text-surface-dark-ink sm:p-8">
                <p className="font-mono text-xs tracking-wider text-gold-bright uppercase">
                  Our Gold Buying Services in {cityInfo.city}
                </p>
                <ul className="mt-5 space-y-3 text-sm text-white sm:text-base">
                  {[
                    "Old Gold Jewellery Buyers",
                    "Scrap Gold Buyers",
                    "Gold Coin Buyers",
                    "Broken Gold Buyers",
                    "Gold Exchange Options",
                  ].map((svc) => (
                    <li
                      key={svc}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3"
                    >
                      <span>{svc}</span>
                      <span className="font-mono text-xs text-gold-bright">
                        Available
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 font-mono text-xs tracking-wider text-gold-bright uppercase">
                  Service Regions Covered
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cityInfo.regions.map((region) => (
                    <span
                      key={region}
                      className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs text-white/85"
                    >
                      {region}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* 3 Simple Steps */}
          <div className="mt-20">
            <h3 className="font-serif text-3xl font-semibold text-ink">
              Sell Your Gold in 3 Simple Steps
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Visit or Appointment",
                  body: `Visit our ${cityInfo.city} store or book an appointment for a doorstep evaluation.`,
                },
                {
                  step: "02",
                  title: "Instant Testing",
                  body: "Get your gold tested using Karat meter technology right in front of you.",
                },
                {
                  step: "03",
                  title: "Instant Payment",
                  body: "Receive your payment immediately via Cash or Bank Transfer (RTGS/IMPS).",
                },
              ].map((s, idx) => (
                <Reveal key={s.step} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl border border-hairline bg-surface p-7">
                    <span className="font-mono text-xs font-bold text-accent">
                      STEP {s.step}
                    </span>
                    <h4 className="mt-3 font-serif text-2xl font-semibold text-ink">
                      {s.title}
                    </h4>
                    <p className="mt-2 text-sm text-ink-soft">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Branch Address Cards */}
          <div className="mt-20">
            <h3 className="font-serif text-3xl font-semibold text-ink">
              Branch Address &amp; Contact in {cityInfo.city}
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {cityInfo.branches.map((b, i) => (
                <Reveal key={b.title} delay={i * 0.08}>
                  <div className="h-full rounded-3xl border border-hairline bg-surface p-6 sm:p-8">
                    <h4 className="font-serif text-2xl font-semibold text-ink">
                      {b.title}
                    </h4>
                    <div className="mt-5 space-y-3 text-sm text-ink-soft">
                      <p className="flex items-start gap-3">
                        <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" />
                        <span>{b.address}</span>
                      </p>
                      <p className="flex items-center gap-3">
                        <PhoneCall className="h-4 w-4 shrink-0 text-accent" />
                        <span>{b.phone}</span>
                      </p>
                      <p className="flex items-center gap-3">
                        <Mail className="h-4 w-4 shrink-0 text-accent" />
                        <span className="break-all">{CONTACT_DETAILS.email}</span>
                      </p>
                      <p className="flex items-center gap-3">
                        <Clock className="h-4 w-4 shrink-0 text-accent" />
                        <span>{b.hours}</span>
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={CONTACT_DETAILS.primaryTel}
                        className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-fg uppercase"
                      >
                        Call Now
                      </a>
                      <Link
                        href="/contact-us"
                        className="inline-flex items-center gap-2 rounded-full border border-hairline-strong px-5 py-2.5 text-xs font-semibold text-ink uppercase"
                      >
                        Contact Us
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* City Testimonials */}
          <div className="mt-20">
            <h3 className="font-serif text-3xl font-semibold text-ink">
              What Our Customers Say
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {cityInfo.testimonials.map((t, idx) => (
                <Reveal key={t.name} delay={idx * 0.07}>
                  <div className="rounded-3xl border border-hairline bg-surface p-7">
                    <p className="font-serif text-xl text-ink">“{t.quote}”</p>
                    <div className="mt-5 flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-accent-fg">
                        {t.initial}
                      </span>
                      <span className="text-sm font-semibold text-ink">
                        {t.name}
                      </span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
