"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, PhoneCall } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";
import { CONTACT_DETAILS, HYDERABAD_BRANCHES } from "@/data/sgoldContent";

function ContactContent() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");
  const [intent, setIntent] = useState("Sell Gold & Get Cash for Gold");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeroBanner
        kicker="Contact Us"
        title="Let's get"
        highlight="in touch"
        subtitle="Have questions about selling your gold or releasing pledged gold? Our team of experts is ready to help you with transparent advice and live market rates."
      />

      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:gap-10 sm:px-8 lg:grid-cols-12">
          {/* Left Contact Info */}
          <Reveal className="space-y-4 sm:space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-hairline bg-surface p-5 sm:p-7">
              <div className="flex items-center gap-2.5 text-accent">
                <MapPin className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold uppercase">
                  Head Office
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {CONTACT_DETAILS.headOffice}
              </p>
            </div>

            <div className="rounded-3xl border border-hairline bg-surface p-5 sm:p-7">
              <div className="flex items-center gap-2.5 text-accent">
                <PhoneCall className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold uppercase">
                  Helpline &amp; WhatsApp
                </span>
              </div>
              <p className="mt-3 font-mono text-base font-semibold text-ink">
                {CONTACT_DETAILS.primaryPhone}
              </p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {CONTACT_DETAILS.secondaryPhones}
              </p>
            </div>

            <div className="rounded-3xl border border-hairline bg-surface p-5 sm:p-7">
              <div className="flex items-center gap-2.5 text-accent">
                <Mail className="h-4 w-4" />
                <span className="font-mono text-xs font-semibold uppercase">
                  Email Support
                </span>
              </div>
              <p className="mt-3 font-mono text-sm font-semibold break-all text-ink">
                {CONTACT_DETAILS.email}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {CONTACT_DETAILS.hours}
              </p>
            </div>
          </Reveal>

          {/* Right Callback Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-3xl border border-hairline bg-surface p-5 shadow-sm sm:p-10">
              <h2 className="font-serif text-3xl font-semibold text-ink">
                Request a Call Back
              </h2>
              <p className="mt-2 text-sm text-ink-soft">
                Get a priority price estimate within minutes.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-2xl bg-surface-dark p-7 text-surface-dark-ink">
                  <CheckCircle2 className="h-9 w-9 text-gold-bright" />
                  <h3 className="mt-4 font-serif text-2xl text-white">
                    Callback Request Received
                  </h3>
                  <p className="mt-2 text-sm text-white/75">
                    Thank you, {name}. Our gold specialist will reach out to{" "}
                    {phone} shortly regarding{" "}
                    <strong className="text-white">{intent}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setEmail("");
                      setLocation("");
                    }}
                    className="mt-6 cursor-pointer rounded-full bg-accent px-6 py-2.5 text-xs font-semibold text-accent-fg uppercase"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] text-ink-muted uppercase">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] text-ink-muted uppercase">
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 99969 09999"
                        className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] text-ink-muted uppercase">
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] text-ink-muted uppercase">
                        Location
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Hyderabad / Tirupati / Warangal"
                        className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] text-ink-muted uppercase">
                      Do you want to?
                    </label>
                    <select
                      value={intent}
                      onChange={(e) => setIntent(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-hairline-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                    >
                      <option>Sell Gold &amp; Get Cash for Gold</option>
                      <option>Release Pledged Gold</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="btn-shimmer w-full cursor-pointer rounded-full bg-accent py-4 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* Branch Grid Summary */}
        <div className="mx-auto mt-20 max-w-7xl border-t border-hairline px-5 pt-16 sm:px-8">
          <h2 className="font-serif text-3xl font-semibold text-ink">
            Visit any of our 20+ locations
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HYDERABAD_BRANCHES.slice(0, 9).map((b) => (
              <div
                key={b.name}
                className="rounded-2xl border border-hairline bg-surface p-5"
              >
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {b.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                  {b.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <SiteShell>
      <ContactContent />
    </SiteShell>
  );
}
