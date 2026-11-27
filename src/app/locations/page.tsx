"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, PhoneCall, Search } from "lucide-react";
import { SiteShell, useBooking } from "@/components/SiteShell";
import { PageHeroBanner, Reveal } from "@/components/MotionPrimitives";
import { HYDERABAD_BRANCHES, REGIONAL_CITIES } from "@/data/sgoldContent";

function LocationsContent() {
  const { openQuote } = useBooking();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HYDERABAD_BRANCHES;
    return HYDERABAD_BRANCHES.filter(
      (b) =>
        b.name.toLowerCase().includes(q) || b.address.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <PageHeroBanner
        kicker="Our Branches"
        title="Find an S Gold"
        highlight="near you"
        subtitle="Visit any of our convenient locations across Hyderabad, Tirupati, Warangal, and Karimnagar for a free, transparent valuation in a highly secure environment."
      />

      <section className="bg-canvas py-14 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Search Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-center sm:pb-8">
            <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Hyderabad Branches ({filtered.length})
            </h2>
            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search area or pincode..."
                className="w-full rounded-full border border-hairline-strong bg-surface py-2.5 pr-4 pl-10 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((branch, idx) => (
              <Reveal key={branch.name} delay={Math.min(idx * 0.03, 0.3)}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-mono text-xs font-semibold text-accent">
                        <MapPin className="h-3.5 w-3.5" />
                        Hyderabad
                      </span>
                      {branch.tag && (
                        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                          {branch.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                      {branch.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {branch.address}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
                    <a
                      href={`tel:${branch.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-1.5 font-mono text-xs font-semibold text-ink hover:text-accent"
                    >
                      <PhoneCall className="h-3.5 w-3.5 shrink-0 text-accent" />
                      <span>{branch.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => openQuote("Branch Visit", branch.name)}
                      className="cursor-pointer font-mono text-xs font-semibold text-accent uppercase hover:underline"
                    >
                      Book Visit →
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Other Cities */}
          <div className="mt-20 border-t border-hairline pt-16">
            <Reveal>
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Other Cities
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Regional Branches
              </h2>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {Object.values(REGIONAL_CITIES).map((c, idx) => (
                <Reveal key={c.slug} delay={idx * 0.08}>
                  <Link
                    href={`/locations/${c.slug}`}
                    className="group flex h-full flex-col justify-between rounded-3xl bg-surface-dark p-7 text-surface-dark-ink transition hover:-translate-y-1"
                  >
                    <div>
                      <span className="font-mono text-xs text-gold-bright uppercase">
                        Regional Hub
                      </span>
                      <h3 className="mt-3 font-serif text-3xl font-semibold text-white">
                        {c.city}
                      </h3>
                      <p className="mt-2 text-sm text-white/75">
                        {c.branches[0].address}
                      </p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold text-gold-bright uppercase group-hover:underline">
                      <span>View City Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function LocationsPage() {
  return (
    <SiteShell>
      <LocationsContent />
    </SiteShell>
  );
}
