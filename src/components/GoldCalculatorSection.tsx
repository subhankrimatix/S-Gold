"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calculator, TrendingUp } from "lucide-react";
import {
  BULLION_TREND_30D,
  BULLION_TREND_7D,
  KARAT_RATES,
} from "@/data/sgoldContent";
import { Reveal } from "./MotionPrimitives";

export function GoldCalculatorSection({
  onOpenQuote,
}: {
  onOpenQuote: (service?: string) => void;
}) {
  const [weight, setWeight] = useState(25);
  const [karatId, setKaratId] = useState("22k");
  const [timeframe, setTimeframe] = useState<"7D" | "30D">("7D");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeKarat =
    KARAT_RATES.find((k) => k.id === karatId) ?? KARAT_RATES[1];

  const estimatedTotal = useMemo(
    () => Math.round(Math.max(0, weight) * activeKarat.ratePerGram),
    [weight, activeKarat]
  );

  const series = timeframe === "7D" ? BULLION_TREND_7D : BULLION_TREND_30D;

  const chart = useMemo(() => {
    const w = 420;
    const h = 150;
    const px = 16;
    const py = 18;
    const prices = series.map((s) => s.price);
    const min = Math.min(...prices) - 25;
    const max = Math.max(...prices) + 25;

    const pts = series.map((item, i) => {
      const x = px + (i / (series.length - 1)) * (w - px * 2);
      const y = h - py - ((item.price - min) / (max - min)) * (h - py * 2);
      return { ...item, x, y };
    });

    const linePath = pts
      .map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(" ");
    const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${h} L ${pts[0].x.toFixed(1)} ${h} Z`;

    return { w, h, pts, linePath, areaPath };
  }, [series]);

  const activePoint =
    hoveredIdx !== null
      ? chart.pts[hoveredIdx]
      : chart.pts[chart.pts.length - 1];

  return (
    <section
      id="calculator"
      className="border-y border-hairline bg-canvas-alt py-14 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
                Gold Calculator &amp; Market Trends
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-5xl">
                Estimate your gold value
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-soft">
              Live market-indexed rates across 24K, 22K, 20K, 18K, and 14K
              purity grades.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          {/* Left Calculator Panel */}
          <Reveal delay={0.05} className="lg:col-span-7">
            <div className="rounded-3xl border border-hairline bg-surface p-5 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <Calculator className="h-4 w-4 text-accent" />
                  <span className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
                    Weight (grams)
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-hairline-strong bg-canvas px-3.5 py-2">
                  <input
                    type="number"
                    min={1}
                    max={1000}
                    step={0.5}
                    value={weight}
                    onChange={(e) => {
                      const val = parseFloat(e.target.value);
                      setWeight(
                        Number.isFinite(val)
                          ? Math.min(1000, Math.max(0, val))
                          : 0
                      );
                    }}
                    aria-label="Weight in grams"
                    className="w-20 bg-transparent text-right font-mono text-lg font-semibold text-ink focus:outline-none"
                  />
                  <span className="font-mono text-xs text-ink-muted">g</span>
                </div>
              </div>

              <div className="mt-5">
                <input
                  type="range"
                  min={1}
                  max={300}
                  step={0.5}
                  value={Math.min(300, weight)}
                  onChange={(e) => setWeight(parseFloat(e.target.value))}
                  className="atelier-slider"
                  aria-label="Weight slider"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {[5, 10, 25, 50, 100].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWeight(w)}
                      className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs transition ${
                        weight === w
                          ? "bg-accent text-accent-fg"
                          : "border border-hairline bg-canvas text-ink-soft hover:border-accent"
                      }`}
                    >
                      {w}g
                    </button>
                  ))}
                </div>
              </div>

              {/* Purity Selector */}
              <div className="mt-7">
                <p className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
                  Purity
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2 min-[380px]:grid-cols-5">
                  {KARAT_RATES.map((k) => {
                    const active = k.id === karatId;
                    return (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => setKaratId(k.id)}
                        className={`cursor-pointer rounded-2xl border py-2.5 text-center transition-all sm:py-3 ${
                          active
                            ? "border-accent bg-accent text-accent-fg shadow-md"
                            : "border-hairline bg-canvas text-ink hover:border-accent/50"
                        }`}
                      >
                        <span className="block font-serif text-base font-semibold sm:text-lg">
                          {k.karat}
                        </span>
                        <span
                          className={`block font-mono text-[10px] ${
                            active ? "opacity-90" : "text-ink-muted"
                          }`}
                        >
                          {k.purityPct}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Estimated Output Bar */}
              <div className="mt-7 flex flex-col justify-between gap-4 rounded-2xl bg-surface-dark p-5 text-surface-dark-ink sm:mt-8 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-gold-bright uppercase">
                    Estimated Value ({weight}g · {activeKarat.karat})
                  </p>
                  <motion.p
                    key={estimatedTotal}
                    initial={{ opacity: 0.7, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 font-serif text-3xl font-semibold text-white sm:text-4xl"
                  >
                    ₹{estimatedTotal.toLocaleString("en-IN")}
                  </motion.p>
                  <p className="mt-1 font-mono text-[11px] text-white/65">
                    @ ₹{activeKarat.ratePerGram.toLocaleString("en-IN")}/g · Zero
                    melting deduction
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenQuote(
                      `Gold Estimate: ${weight}g (${activeKarat.karat}) — ₹${estimatedTotal.toLocaleString("en-IN")}`
                    )
                  }
                  className="btn-shimmer inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-semibold tracking-wider text-accent-fg uppercase transition hover:bg-accent-hover sm:w-auto"
                >
                  <span>Get Exact Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right Market Trends Card */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-hairline bg-surface p-5 shadow-sm sm:p-8">
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-accent" />
                      <span className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">
                        Market Trends
                      </span>
                    </div>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                      Gold Rate History
                    </h3>
                  </div>

                  {/* 7D / 30D Toggle */}
                  <div className="flex rounded-full border border-hairline bg-canvas p-1">
                    {(["7D", "30D"] as const).map((tf) => (
                      <button
                        key={tf}
                        type="button"
                        onClick={() => {
                          setTimeframe(tf);
                          setHoveredIdx(null);
                        }}
                        className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-semibold transition ${
                          timeframe === tf
                            ? "bg-accent text-accent-fg"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {tf}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 rounded-2xl border border-hairline bg-canvas px-4 py-3">
                  <div>
                    <p className="font-mono text-[10px] text-ink-muted uppercase">
                      22K Rate · {activePoint.label}
                    </p>
                    <p className="font-serif text-2xl font-semibold text-ink">
                      ₹{activePoint.price.toLocaleString("en-IN")}{" "}
                      <span className="font-mono text-xs font-normal text-ink-muted">
                        / gram
                      </span>
                    </p>
                  </div>
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                    Live Indexed
                  </span>
                </div>

                {/* Animated Trend SVG */}
                <div className="mt-5">
                  <svg
                    viewBox={`0 0 ${chart.w} ${chart.h}`}
                    className="h-36 w-full overflow-visible sm:h-40"
                    role="img"
                    aria-label="Gold rate trend chart"
                  >
                    <defs>
                      <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor="var(--gold)"
                          stopOpacity="0.3"
                        />
                        <stop
                          offset="100%"
                          stopColor="var(--gold)"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    <path d={chart.areaPath} fill="url(#trendFill)" />
                    <motion.path
                      key={timeframe}
                      d={chart.linePath}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    />
                    {chart.pts.map((pt, i) => (
                      <g key={pt.label}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={hoveredIdx === i ? 6 : 3.5}
                          fill={
                            hoveredIdx === i ? "var(--gold-bright)" : "var(--accent)"
                          }
                          stroke="var(--surface)"
                          strokeWidth="2"
                          className="transition-all"
                        />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={14}
                          fill="transparent"
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredIdx(i)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          onClick={() => setHoveredIdx(hoveredIdx === i ? null : i)}
                        />
                      </g>
                    ))}
                  </svg>
                </div>
              </div>

              <p className="mt-4 border-t border-hairline pt-4 text-xs text-ink-muted">
                Rates update dynamically with bullion spot markets. Bring your
                ornaments for an exact XRF purity reading.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
